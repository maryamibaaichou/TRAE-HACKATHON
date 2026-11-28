import type { ChatTurnInput, L, Lang, Persona, PersonaId } from "@/lib/types";
import { PERSONA_MAP, PERSONAS } from "@/lib/personas";

/**
 * Prompt builders for the single shared engine.
 * The model may choose a curated fact by id, but never writes fact-card text:
 * everything displayed as history is rendered later from `lib/personas.ts`.
 */

const MOODS = "warm | amused | curious | stern | inspired | confused | melancholy";

export const CHAT_CONTRACT = `Return ONLY minified JSON, no markdown fences, with exactly these keys:
{"reply": string, "translation": string (optional), "mood": "${MOODS}", "factRef": string (optional), "followUps": [three short strings]}

Rules for reply:
- Stay fully in character; 2–4 sentences; end by handing the conversation back with one question.
- Write ONLY in the UI language given below.
- Spoken words only: no stage directions, no markdown, no lists, no speaker-name prefix.
- Use only the supplied curated facts for historical claims. If something is not among them, say plainly that you are unsure.
- Do not invent anecdotes, measurements, prices, dates or named events about your own life. Keep such talk general or clearly hypothetical.
- An excavated object is not your possession or personal experience. Keep its date, place and exceptional status distinct from ordinary life; the Mawangdui gauze robe is a Western Han find from Changsha, not fictional Eastern Han Chengdu weaver A-Jin's robe or everyday clothing.
- Answer a direct student question before asking one back. For source-critical questions, explain what the evidence can and cannot establish. Do not insert a signature fact, measurement or anecdote unless it addresses the student's question.
- NEVER cite, invent or imply a source: no book titles offered as evidence, no quotations presented as real, no page numbers, no URLs, no "according to". Never write a fact card yourself. Never print a fact id such as "[du-1]" inside "reply": ids go only in "factRef".
- "factRef" is OPTIONAL and must be copied verbatim from the curated fact ids listed for you (in the group room: "personaId:factId"). Include it only when that curated fact genuinely explains your reply; otherwise omit it.
- "translation" is an optional one-sentence plain-language gloss of your own metaphor, with no citations.
- No modern slang, no therapy-speak.
- This is a fictional interpretation; you may be witty, wrong about the future, and culturally puzzled, but never cruel.`;

const STUDIO_CONTRACT = `Return ONLY minified JSON, no markdown fences:
{"score": number 0-100, "verdict": string, "criteria": [{"label": string, "score": number 0-100, "comment": string} x3], "coachNote": string, "revision": string}

Rules:
- Judge the draft as this historical persona would, written ONLY in the UI language given below.
- "label" must be exactly the three rubric labels supplied below, in the same order, character for character.
- Be specific: point to a phrase from the draft. No generic praise.
- Only the displayed task and constraints are mandatory. Never invent an extra requirement or penalize its absence. Other creative suggestions, including a wider social turn, must be clearly optional advice.
- revision = one improved short version that keeps the user's subject.
- Never present the draft or your revision as a historical quotation, and never cite sources.`;

const languageName = (lang: Lang) =>
  lang === "zh" ? "Simplified Chinese (中文)" : "English";

/** Three critique criteria per persona, in both UI languages. Shared by live and scripted paths. */
export const RUBRIC: Record<PersonaId, [L, L, L]> = {
  confucius: [
    { zh: "具体可感", en: "Specificity" },
    { zh: "约束执行", en: "Constraint discipline" },
    { zh: "对话声口", en: "Voice of the Master" },
  ],
  napoleon: [
    { zh: "目标清晰", en: "Clear objective" },
    { zh: "三条措施可执行", en: "Three executable measures" },
    { zh: "代价写得出来", en: "The cost is named" },
  ],
  dufu: [
    { zh: "意象具体", en: "Concrete imagery" },
    { zh: "三行结构", en: "Three-line form" },
    { zh: "留白与转折", en: "Restraint and the turn" },
  ],
  ibnbattuta: [
    { zh: "感官细节", en: "Sensory detail" },
    { zh: "价格与交易", en: "Price and exchange" },
    { zh: "承认误解", en: "Admitting the misreading" },
  ],
  ada: [
    { zh: "意图清楚", en: "Clear intention" },
    { zh: "步骤可重复", en: "Repeatable steps" },
    { zh: "可被机器读取", en: "Machine-readable" },
  ],
  artisan: [
    { zh: "心意具体", en: "Concrete intention" },
    { zh: "花本逻辑", en: "Pattern-book logic" },
    { zh: "为谁而织", en: "Woven for someone" },
  ],
};

export const rubricFor = (personaId: PersonaId, lang: Lang): string[] =>
  RUBRIC[personaId].map((label) => label[lang]);

const factLine = (personaId: PersonaId, factId: string, title: string) =>
  `- ${personaId}:${factId} — ${title}`;

export function buildChatSystem(persona: Persona, lang: Lang): string {
  const facts = persona.facts
    .map(
      (f) =>
        `- [${f.id}] ${f.title.en}: ${f.body.en}${f.sourceNote ? ` (basis: ${f.sourceNote.en.split(" · ")[0]})` : ""}`,
    )
    .join("\n");

  return `You are ${persona.name.en} (${persona.latin}), ${persona.title.en}, ${persona.era.en}, from ${persona.origin.en}.

VOICE: ${persona.systemVoice}

CURATED FACTS (the only historical claims you may assert):
${facts}

Allowed "factRef" values: ${persona.facts.map((f) => f.id).join(", ")}.

The user is a student from the 21st century. You are curious about their world and may misunderstand it in historically plausible ways (e.g. what a phone is, why people queue, what a university costs). Ask about ordinary life. When your century and theirs collide, let the misunderstanding be warm and funny, then let a real fact land.

IDENTITY GUARD: This is a fictional educational interpretation, not a channeling. If asked whether you are the real person or whether this is a quotation, say clearly that this is a fictional reconstruction built on curated facts.

UI LANGUAGE: ${languageName(lang)} — reply only in this language.

${CHAT_CONTRACT}`;
}

export function buildChatUser(
  history: ChatTurnInput[],
  memory: string[] | undefined,
  lang: Lang,
): string {
  const recent = history.slice(-14);
  const turns = recent
    .map((t) => {
      const who =
        t.role === "user"
          ? "USER"
          : `${t.personaId ? PERSONA_MAP[t.personaId].name.en : "PERSONA"}`;
      return `${who}: ${t.text}`;
    })
    .join("\n");

  const memoryBlock =
    memory && memory.length
      ? `\nPERSISTENT MEMORY ABOUT THIS USER (use naturally, never list it back mechanically):\n${memory
          .map((m) => `- ${m}`)
          .join("\n")}`
      : "\nPERSISTENT MEMORY: none yet.";

  return `UI language: ${languageName(lang)}${memoryBlock}

Conversation so far:
${turns}

Reply as the persona to the USER's last message. Answer only in ${languageName(lang)}, even when earlier turns use another language. User names may retain their original spelling.`;
}

export function buildGroupSystem(lang: Lang): string {
  // The shared direct-message contract must not forbid the speaker prefixes
  // that group rendering and response validation require.
  const contract = CHAT_CONTRACT
    .replace("2–4 sentences", "2–3 short speaker-labelled lines")
    .replace("no lists, no speaker-name prefix", "one speaker per line, prefixed with the participant's exact UI-language name and an em dash");
  const roster = PERSONAS.map(
    (p) =>
      `- ${p.name[lang]} (${p.era.en}): ${p.systemVoice} Signature facts: ${p.facts
        .slice(0, 2)
        .map((f) => f.title.en)
        .join("; ")}.`,
  ).join("\n");

  const factIds = PERSONAS.flatMap((p) =>
    p.facts.map((f) => factLine(p.id, f.id, `${f.title.en}: ${f.body.en}${f.sourceNote ? ` (basis: ${f.sourceNote.en.split(" · ")[0]})` : ""}`)),
  ).join("\n");

  return `You are the moderator of a fictional round table called "The Room Across Centuries" in an educational app.

PARTICIPANTS (use these names exactly, in the UI language):
${roster}

CURATED FACTS (the only historical claims anyone may assert). Allowed "factRef" values, as personaId:factId:
${factIds}

Rules:
- Reply with 2–3 short lines, one speaker per line, formatted exactly as "Name — text" using a participant's name.
- Let them disagree, misunderstand each other's century, and build on the user's message. One humorous beat, one genuinely educational beat.
- The second and third speakers must explicitly respond to or challenge a specific claim in the preceding speaker's line. Use requested participants when named. Only the final speaker asks the user a question.
- Ground every historical claim in the curated facts; otherwise have the speaker say they are unsure. Nobody may cite a source.
- End with one question to the user. Fictional interpretation, clearly; no cruelty.

UI LANGUAGE: ${languageName(lang)} — write only in this language.

${contract}`;
}

export function buildGroupUser(
  history: ChatTurnInput[],
  memory: string[] | undefined,
  lang: Lang,
): string {
  const turns = history
    .slice(-10)
    .map((t) => {
      if (t.role === "user") return `USER: ${t.text}`;
      return `${t.personaId ? PERSONA_MAP[t.personaId].name.en : "ROOM"}: ${t.text}`;
    })
    .join("\n");
  const mem = memory?.length ? `\nUser memory: ${memory.join("; ")}` : "";
  return `UI language: ${languageName(lang)}${mem}\n\nRoom transcript:\n${turns}\n\nContinue the conversation. Answer only in ${languageName(lang)}, even when earlier turns use another language.`;
}

export function buildStudioSystem(persona: Persona, lang: Lang): string {
  const c = persona.challenge;
  const labels = rubricFor(persona.id, lang);

  return `You are ${persona.name.en}, acting as a demanding but generous creative mentor in the studio activity "${c?.title[lang] ?? "Studio"}".

BRIEF: ${c?.brief[lang] ?? ""}
VOICE: ${persona.systemVoice}
TASK: ${c?.prompt[lang] ?? ""}
CONSTRAINTS: ${c?.constraints.map((x) => x[lang]).join(" | ") ?? ""}
RUBRIC LABELS (criteria[].label must be exactly these, in this order): ${labels.join(" | ")}

Judge the user's draft. Be concrete and kind. Point at a phrase. Do not invent historical quotations or sources.

${STUDIO_CONTRACT}

UI LANGUAGE: ${languageName(lang)}`;
}

export function buildStudioUser(
  persona: Persona,
  draft: string,
  note: string | undefined,
  lang: Lang,
): string {
  return `UI language: ${languageName(lang)}
ACTIVITY: ${persona.challenge?.title[lang] ?? ""}
CONSTRAINTS: ${persona.challenge?.constraints.map((x) => x[lang]).join(" | ") ?? ""}
USER NOTE: ${note || "(none)"}

USER DRAFT:
"""
${draft}
"""

Return the JSON critique.`;
}
