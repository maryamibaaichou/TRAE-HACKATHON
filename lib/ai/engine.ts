import type {
  ChatRequest,
  ChatResult,
  ChatTurnInput,
  Lang,
  Mood,
  PersonaId,
  StudioCriterion,
  StudioFeedback,
  StudioRequest,
} from "@/lib/types";
import { isPersonaId } from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";
import { normalizeLine } from "@/lib/content";
import {
  RUBRIC,
  buildChatSystem,
  buildChatUser,
  buildGroupSystem,
  buildGroupUser,
  buildStudioSystem,
  buildStudioUser,
} from "./prompt";
import { completeJSON, detectProvider, parseJSONLoose } from "./provider";
import { scriptedChat, scriptedScenario, scriptedStudio } from "./scripted";

const MOODS: Mood[] = [
  "warm",
  "amused",
  "curious",
  "stern",
  "inspired",
  "confused",
  "melancholy",
];

const MAX_TURNS = 16;
const MAX_TEXT = 800;
const MAX_REPLY = 1400;

export class ValidationError extends Error {
  status = 400;
}

/* ------------------------------------------------------------- sanitising */

const URL_RE = /(?:https?:\/\/|www\.)\s*\S+/gi;
/** Fact ids such as "[nap-2]" belong in factRef, never in spoken text. */
const FACT_ID_RE = /\s*\[\s*(?:[a-z]+-)?[a-z]+-\d+\s*\]/gi;
const KNOWN_FACT_ID_RE = new RegExp(`\\b(?:${Object.values(PERSONA_MAP).flatMap((persona) =>
  persona.facts.map((fact) => `(?:${persona.id}:)?${fact.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`),
).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");

function reject(kind: "chat" | "group" | "studio", reason: string): null {
  // Server-side only, no content: makes a silent fallback diagnosable.
  console.warn(`[ai] live ${kind} rejected: ${reason}`);
  return null;
}

/** Removes anything that could act as a citation link. */
function scrub(text: string): string {
  return text
    .replace(URL_RE, "")
    .replace(FACT_ID_RE, "")
    .replace(KNOWN_FACT_ID_RE, "")
    .replace(/\(\s*[,;，；\s]*\)|\[\s*[,;，；\s]*\]/g, "")
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").trimEnd())
    .join("\n")
    .trim();
}

/** A gloss must not pose as a citation. */
function looksLikeCitation(text: string): boolean {
  return (
    /(?:https?:\/\/|www\.|doi:|isbn|p\.\s?\d|page \d)/i.test(text) ||
    /^(?:source|sources|reference|出处|来源|引自|据《)/i.test(text.trim())
  );
}

function cleanList(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  const out: string[] = [];
  for (const v of values) {
    if (typeof v !== "string") continue;
    const s = scrub(v)
      .replace(/^[-–—•*\d.)\s]+/, "")
      .replace(/^["'“”‘’]+|["'“”‘’]+$/g, "")
      .trim();
    if (s.length >= 2 && s.length <= 120 && !out.includes(s)) out.push(s);
    if (out.length === 3) break;
  }
  return out;
}

/**
 * The reply must be in the UI language. Allows a few CJK characters in
 * English (proper nouns) and some Latin in Chinese (names, terms).
 */
function matchesLanguage(text: string, lang: Lang): boolean {
  const cjk = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]/g) ?? []).length;
  if (lang === "zh") return cjk >= 4 && cjk >= latin * 0.15;
  return cjk <= 6 || cjk < latin * 0.25;
}

/* ---------------------------------------------------------- curated facts */

/** Resolves a model-supplied reference to a curated fact. Never returns model text. */
function curatedCard(ref: unknown, lang: Lang): ChatResult["contextCard"] {
  if (typeof ref !== "string") return undefined;
  const raw = ref.trim().replace(/[`"'\[\]{}]/g, "");
  if (!raw) return undefined;
  const [pid, fid] = raw.includes(":") ? raw.split(":", 2) : ["", raw];
  // A bare id is looked up across all personas (ids are prefixed per persona).
  const pool = isPersonaId(pid) ? [PERSONA_MAP[pid]] : Object.values(PERSONA_MAP);
  for (const p of pool) {
    const fact = p.facts.find((f) => f.id === fid);
    if (fact) {
      return {
        title: fact.title[lang],
        body: fact.body[lang],
        year: fact.year,
        sourceNote: fact.sourceNote?.[lang],
      };
    }
  }
  return undefined;
}

/* ----------------------------------------------------------------- history */

function cleanHistory(input: unknown): ChatTurnInput[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter((m): m is ChatTurnInput => {
      if (!m || typeof m !== "object") return false;
      const t = m as ChatTurnInput;
      return (
        (t.role === "user" || t.role === "persona") &&
        typeof t.text === "string" &&
        t.text.trim().length > 0
      );
    })
    .slice(-MAX_TURNS)
    .map((m) => ({
      role: m.role,
      personaId: m.personaId && isPersonaId(m.personaId) ? m.personaId : undefined,
      text: m.text.slice(0, MAX_TEXT),
    }));
}

export function getEngineStatus() {
  const provider = detectProvider();
  return provider
    ? { live: true, engine: `${provider.label}:${provider.model}` }
    : { live: false, engine: "scripted" };
}

function normalizeMood(value: unknown): Mood {
  return typeof value === "string" && (MOODS as string[]).includes(value)
    ? (value as Mood)
    : "curious";
}

/* ------------------------------------------------------------------- chat */

interface NormalizedChat {
  reply: string;
  translation?: string;
  mood: Mood;
  factRef?: unknown;
  followUps: string[];
}

/** Accepts either the contracted JSON object or a bare prose reply. */
function readChatPayload(text: string): NormalizedChat | null {
  // Parse the contract before scrubbing prose, so factRef remains available to
  // the curated resolver even when the same token is removed from dialogue.
  const bare = text.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  // A double-encoded reply arrives as a quoted JSON string; unwrap it.
  if (/^".{1,1200}"$/.test(bare)) {
    try {
      const inner: unknown = JSON.parse(bare);
      if (typeof inner === "string") return readChatPayload(inner);
    } catch {
      /* not JSON after all: fall through and treat as prose */
    }
  }
  const parsed = parseJSONLoose<Record<string, unknown>>(bare);
  // A double-encoded reply arrives as a bare JSON string.
  if (typeof parsed === "string") return readChatPayload(parsed);
  if (parsed && typeof parsed === "object") {
    const reply = typeof parsed.reply === "string" ? scrub(parsed.reply) : "";
    if (!reply) return null;
    return {
      reply,
      translation:
        typeof parsed.translation === "string" ? scrub(parsed.translation) : undefined,
      mood: normalizeMood(parsed.mood),
      factRef: parsed.factRef,
      followUps: cleanList(parsed.followUps),
    };
  }
  // Tolerate a model that answered in plain prose instead of JSON.
  const prose = scrub(bare);
  if (!prose || /[{}]/.test(prose) || prose.length > MAX_REPLY) return null;
  return { reply: prose, mood: "curious", followUps: [] };
}

function tidyDirectReply(reply: string, persona: PersonaId): string {
  // "Napoleon Bonaparte:", "拿破仑：" and the bare given name "Napoleon:" all count as a prefix.
  const names = [
    PERSONA_MAP[persona].name.en,
    PERSONA_MAP[persona].name.zh,
    PERSONA_MAP[persona].name.en.split(/\s+/)[0],
  ];
  return reply.replace(
    new RegExp(`^(?:${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\s*[:：]\\s*`, "i"),
    "",
  );
}

/** Group replies are kept only as "Name — text" speaker lines. */
function tidyGroupReply(reply: string): string | null {
  const lines = reply
    .split("\n")
    .map((line) => line.replace(/\*\*/g, "").trim())
    .filter(Boolean)
    .map((line) => line.replace(/^([^—–:]{1,40}?)\s*[:：]\s+(.+)$/, "$1 — $2"));
  const speakers = lines.filter((line) => /\s[—–]\s/.test(line));
  return speakers.length >= 2 ? speakers.slice(0, 4).join("\n") : null;
}

function normalizeChat(
  raw: unknown,
  target: PersonaId | "group",
  lang: Lang,
  engine: string,
): ChatResult | null {
  const kind = target === "group" ? "group" : "chat";
  const payload = readChatPayload(typeof raw === "string" ? raw : "");
  if (!payload) return reject(kind, "unreadable");
  let { reply } = payload;

  if (target === "group") {
    const grouped = tidyGroupReply(reply);
    if (!grouped) return reject(kind, "fewer than two speakers");
    reply = grouped;
  } else {
    reply = tidyDirectReply(reply, target).trim();
  }
  // Chinese says more per character, so its floor is lower.
  if (reply.length < (lang === "zh" ? 6 : 12) || reply.length > MAX_REPLY) {
    return reject(kind, `length ${reply.length}`);
  }
  if (!matchesLanguage(reply, lang)) return reject(kind, "wrong language");
  if (looksLikeCitation(reply)) return reject(kind, "citation in reply");

  const translation = payload.translation?.slice(0, 300);
  return {
    speakerId: target,
    reply,
    translation: translation && !looksLikeCitation(translation) ? translation : undefined,
    mood: payload.mood,
    contextCard: curatedCard(payload.factRef, lang),
    followUps: payload.followUps,
    source: "live",
    engine,
  };
}

export async function runChat(req: ChatRequest): Promise<ChatResult> {
  const target = req.target === "group" ? "group" : req.target;
  if (target !== "group" && !isPersonaId(target)) {
    throw new ValidationError("Unknown conversation target");
  }
  const lang: Lang = req.lang === "en" ? "en" : "zh";
  const history = cleanHistory(req.history);
  const lastUser = [...history].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    throw new ValidationError("A user message is required");
  }

  // Suggested scenario turns use their reviewed text and truthful scripted label.
  // New questions still take the live path; matching remains exact and history-aware.
  const scenario = scriptedScenario(target, lastUser.text, lang, history);
  if (scenario) return scenario;
  if (target !== "group" && PERSONA_MAP[target].starters.some((starter) =>
    [starter.zh, starter.en].some((line) => normalizeLine(line) === normalizeLine(lastUser.text)),
  )) return scriptedChat(target, lastUser.text, lang, history);

  const memory = Array.isArray(req.memory)
    ? req.memory.filter((m): m is string => typeof m === "string").slice(0, 8)
    : [];

  const live = await (async () => {
    try {
      if (target === "group") {
        const res = await completeJSON(
          buildGroupSystem(lang),
          buildGroupUser(history, memory, lang),
          0.85,
        );
        if (!res) return null;
        return normalizeChat(res.text, "group", lang, res.engine);
      }
      const persona = PERSONA_MAP[target as PersonaId];
      const res = await completeJSON(
        buildChatSystem(persona, lang),
        buildChatUser(history, memory, lang),
        0.8,
      );
      if (!res) return null;
      return normalizeChat(res.text, target as PersonaId, lang, res.engine);
    } catch {
      return null;
    }
  })();

  if (live) return live;

  return scriptedChat(target, lastUser.text, lang, history);
}

/* ----------------------------------------------------------------- studio */

function clampScore(v: unknown): number {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return 70;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function textOr(value: unknown, lang: Lang, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const s = scrub(value);
  if (!s || looksLikeCitation(s) || !matchesLanguage(s, lang)) return fallback;
  return s.slice(0, 600);
}

function normalizeStudio(raw: unknown, personaId: PersonaId, lang: Lang): StudioFeedback | null {
  const parsed = parseJSONLoose<Record<string, unknown>>(typeof raw === "string" ? raw : "");
  if (!parsed || typeof parsed !== "object") return reject("studio", "unreadable");

  const persona = PERSONA_MAP[personaId];
  const labels = RUBRIC[personaId].map((label) => label[lang]);
  const rows = Array.isArray(parsed.criteria) ? parsed.criteria : [];

  const criteria: StudioCriterion[] = labels.map((label, i) => {
    const row = (rows[i] ?? {}) as Record<string, unknown>;
    return {
      // Labels are always ours, so a zh UI never shows English ones (and vice versa).
      label,
      score: clampScore(row.score),
      comment: textOr(
        row.comment,
        lang,
        lang === "zh" ? "这一项还需要更具体。" : "This one still needs to be more specific.",
      ),
    };
  });

  const zh = lang === "zh";
  const verdict = textOr(parsed.verdict, lang, zh ? "读完了。还有一处可以更具体。" : "Read. One place could be more concrete.");
  const coachNote = textOr(
    parsed.coachNote,
    lang,
    zh ? "删掉一个抽象词，留下一个物件。" : "Cut one abstraction, keep one object.",
  );
  const revision = textOr(parsed.revision, lang, persona.challenge?.example[lang] ?? "");
  const score = clampScore(parsed.score);
  if (!revision || !rows.length || score < 5) return reject("studio", "incomplete");

  return {
    score,
    verdict,
    criteria,
    coachNote,
    revision,
    source: "live",
  };
}

export async function runStudio(req: StudioRequest): Promise<StudioFeedback> {
  const personaId = req.personaId;
  if (!isPersonaId(personaId)) {
    throw new ValidationError("Unknown persona");
  }
  const persona = PERSONA_MAP[personaId];
  if (!persona.challenge) {
    throw new ValidationError("This persona has no text studio");
  }
  const draft = typeof req.draft === "string" ? req.draft.trim().slice(0, 2000) : "";
  if (draft.length < 10) {
    throw new ValidationError("Draft is too short");
  }
  const lang: Lang = req.lang === "en" ? "en" : "zh";

  const live = await (async () => {
    try {
      const res = await completeJSON(
        buildStudioSystem(persona, lang),
        buildStudioUser(persona, draft, req.note, lang),
        0.55,
      );
      if (!res) return null;
      return normalizeStudio(res.text, personaId, lang);
    } catch {
      return null;
    }
  })();

  if (live) return live;
  return scriptedStudio(persona, draft, lang);
}
