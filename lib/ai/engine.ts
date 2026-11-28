import type {
  ChatRequest,
  ChatResult,
  ChatTurnInput,
  Lang,
  Mood,
  PersonaId,
  StudioFeedback,
  StudioRequest,
} from "@/lib/types";
import { isPersonaId } from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";
import {
  buildChatSystem,
  buildChatUser,
  buildGroupSystem,
  buildGroupUser,
  buildStudioSystem,
  buildStudioUser,
} from "./prompt";
import { completeJSON, detectProvider, parseJSONLoose } from "./provider";
import { scriptedChat, scriptedStudio } from "./scripted";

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

export class ValidationError extends Error {
  status = 400;
}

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

function normalizeChat(
  raw: unknown,
  target: PersonaId | "group",
  lang: Lang,
  engine: string,
): ChatResult | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const reply = typeof obj.reply === "string" ? obj.reply.trim() : "";
  if (!reply) return null;

  const followUps = Array.isArray(obj.followUps)
    ? obj.followUps.filter((x): x is string => typeof x === "string" && !!x.trim()).slice(0, 3)
    : [];

  let contextCard: ChatResult["contextCard"] | undefined;
  if (obj.contextCard && typeof obj.contextCard === "object") {
    const c = obj.contextCard as Record<string, unknown>;
    if (typeof c.title === "string" && typeof c.body === "string") {
      contextCard = {
        title: c.title,
        body: c.body,
        year: typeof c.year === "string" ? c.year : undefined,
        sourceNote: typeof c.sourceNote === "string" ? c.sourceNote : undefined,
      };
    }
  }

  return {
    speakerId: target,
    reply: reply.slice(0, 1400),
    translation:
      typeof obj.translation === "string" && obj.translation.trim()
        ? obj.translation.slice(0, 400)
        : undefined,
    mood: normalizeMood(obj.mood),
    contextCard,
    followUps,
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
        const parsed = parseJSONLoose<unknown>(res.text);
        return normalizeChat(parsed, "group", lang, res.engine);
      }
      const persona = PERSONA_MAP[target as PersonaId];
      const res = await completeJSON(
        buildChatSystem(persona, lang),
        buildChatUser(history, memory, lang),
        0.8,
      );
      if (!res) return null;
      const parsed = parseJSONLoose<unknown>(res.text);
      return normalizeChat(parsed, target as PersonaId, lang, res.engine);
    } catch {
      return null;
    }
  })();

  if (live) return live;

  return scriptedChat(target, lastUser.text, lang);
}

function clampScore(v: unknown): number {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return 70;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function normalizeStudio(
  raw: unknown,
  personaId: PersonaId,
  lang: Lang,
): StudioFeedback | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  const criteriaRaw = Array.isArray(obj.criteria) ? obj.criteria : [];
  const persona = PERSONA_MAP[personaId];

  const fallbackLabels =
    lang === "zh"
      ? ["具体可感", "约束执行", "人物声口"]
      : ["Specificity", "Constraint discipline", "Voice"];

  const criteria = criteriaRaw
    .slice(0, 3)
    .map((c, i) => {
      const row = (c ?? {}) as Record<string, unknown>;
      return {
        label:
          typeof row.label === "string" && row.label.trim()
            ? row.label
            : fallbackLabels[i] ?? `Criterion ${i + 1}`,
        score: clampScore(row.score),
        comment:
          typeof row.comment === "string" && row.comment.trim()
            ? row.comment
            : lang === "zh"
              ? "再具体一点。"
              : "Be more specific.",
      };
    });

  while (criteria.length < 3) {
    criteria.push({
      label: fallbackLabels[criteria.length],
      score: 70,
      comment: lang === "zh" ? "再具体一点。" : "Be more specific.",
    });
  }

  const verdict =
    typeof obj.verdict === "string" && obj.verdict.trim()
      ? obj.verdict
      : lang === "zh"
        ? "读完了。还有一处可以更具体。"
        : "Read. One place could be more concrete.";

  return {
    score: clampScore(obj.score),
    verdict,
    criteria,
    coachNote:
      typeof obj.coachNote === "string" && obj.coachNote.trim()
        ? obj.coachNote
        : lang === "zh"
          ? "删掉一个抽象词，留下一个物件。"
          : "Cut one abstraction, keep one object.",
    revision:
      typeof obj.revision === "string" && obj.revision.trim()
        ? obj.revision
        : persona.challenge?.example[lang] ?? "",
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
      const parsed = parseJSONLoose<unknown>(res.text);
      return normalizeStudio(parsed, personaId, lang);
    } catch {
      return null;
    }
  })();

  if (live) return live;
  return scriptedStudio(persona, draft, lang);
}
