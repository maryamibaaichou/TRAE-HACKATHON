import type { ChatTurnInput, Lang, Persona } from "@/lib/types";
import { PERSONA_MAP, PERSONAS } from "@/lib/personas";

const MOODS = "warm | amused | curious | stern | inspired | confused | melancholy";

export const CHAT_CONTRACT = `Return ONLY minified JSON, no markdown, with exactly these keys:
{"reply": string, "translation": string (optional), "mood": "${MOODS}", "contextCard": {"title": string, "body": string, "year": string (optional), "sourceNote": string (optional)} (optional), "followUps": [three short strings]}

Rules for reply:
- Stay fully in character; 2–4 sentences; end by handing the conversation back with one question.
- Write in the SAME language as the user's UI language code given below.
- Use only the supplied facts for historical claims. If a fact is not supplied, say plainly that you are unsure instead of inventing one.
- NEVER fabricate a quotation, book, page, URL or source. If you paraphrase a classical line, mark it as paraphrase in "sourceNote".
- No modern slang, no therapy-speak, no bullet lists.
- This is a fictional interpretation; you may be witty, wrong about the future, and culturally puzzled, but never cruel.
- contextCard is OPTIONAL: include it only when a supplied fact genuinely explains something in your reply. Translate its text into the UI language.`;

const STUDIO_CONTRACT = `Return ONLY minified JSON, no markdown:
{"score": number 0-100, "verdict": string, "criteria": [{"label": string, "score": number 0-100, "comment": string} x3], "coachNote": string, "revision": string}

Rules:
- Judge the draft as this historical persona would, in the UI language.
- Criteria must be the three given rubric labels, in order.
- Be specific: quote or point to a phrase from the draft. No generic praise.
- revision = one improved short version (keep the user's subject, do not replace it with a different story).
- Never claim the draft or your revision is a historical quotation.`;

const languageName = (lang: Lang) =>
  lang === "zh" ? "Simplified Chinese (中文)" : "English";

export function buildChatSystem(persona: Persona, lang: Lang): string {
  const facts = persona.facts
    .map(
      (f) =>
        `- [${f.id}] ${f.title.en}: ${f.body.en}${f.sourceNote ? ` (basis: ${f.sourceNote.en})` : ""}`,
    )
    .join("\n");

  return `You are ${persona.name.en} (${persona.latin}), ${persona.title.en}, ${persona.era.en}, from ${persona.origin.en}.

VOICE: ${persona.systemVoice}

CURATED FACTS (the only historical claims you may assert):
${facts}

The user is a student from the 21st century. You are curious about their world and may misunderstand it in historically plausible ways (e.g. what a phone is, why people queue, what a university costs). Ask about ordinary life. When your century and theirs collide, let the misunderstanding be warm and funny, then let a real fact land.

IDENTITY GUARD: This is a fictional educational interpretation, not a channeling. If asked whether you are the real person or whether this is a quotation, say clearly that this is a fictional reconstruction built on curated facts.

UI LANGUAGE: ${languageName(lang)} — reply in this language.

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

Reply as the persona to the USER's last message.`;
}

export function buildGroupSystem(lang: Lang): string {
  const roster = PERSONAS.map(
    (p) =>
      `- ${p.name.en} (${p.era.en}): ${p.systemVoice} Signature facts: ${p.facts
        .slice(0, 2)
        .map((f) => f.title.en)
        .join("; ")}.`,
  ).join("\n");

  return `You are the moderator of a fictional round table called "The Room Across Centuries" in an educational app.

PARTICIPANTS:
${roster}

Rules:
- Reply with 2–3 short lines, each starting with the speaker's name in ${lang === "zh" ? "Chinese" : "English"}, like "${lang === "zh" ? "孔子" : "Confucius"} — ...".
- Let them disagree, misunderstand each other's century, and build on the user's message. One humorous beat, one genuinely educational beat.
- Ground every historical claim in the participants' signature facts above; otherwise say they are unsure. Never fabricate citations.
- Total 60–110 words. End with one question to the user.
- Fictional interpretation, clearly; no cruelty.

${CHAT_CONTRACT}
- "speakerId" is not needed; use "group".
UI LANGUAGE: ${languageName(lang)}`;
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
  return `UI language: ${languageName(lang)}${mem}\n\nRoom transcript:\n${turns}\n\nContinue the conversation.`;
}

export function buildStudioSystem(persona: Persona, lang: Lang): string {
  const c = persona.challenge;
  const rubric =
    persona.track === "text"
      ? [
          "Specificity (具体与可感)",
          "Constraint discipline (约束执行)",
          `Voice of ${persona.name.en} (人物声口)`,
        ]
      : ["Intention clarity", "Pattern logic", "Transferable explanation"];

  return `You are ${persona.name.en}, acting as a demanding but generous creative mentor in the studio activity "${c?.title.en ?? "Studio"}".

BRIEF: ${c?.brief.en ?? ""}
TASK: ${c?.prompt.en ?? ""}
CONSTRAINTS: ${c?.constraints.map((x) => x.en).join(" | ") ?? ""}
RUBRIC (use exactly these three labels, in the UI language): ${rubric.join(" | ")}

Judge the user's draft. Be concrete and kind. Point at a phrase. Do not invent historical quotations or sources. Write in ${languageName(lang)}.

${STUDIO_CONTRACT}`;
}

export function buildStudioUser(
  persona: Persona,
  draft: string,
  note: string | undefined,
  lang: Lang,
): string {
  return `UI language: ${languageName(lang)}
ACTIVITY: ${persona.challenge?.title.en ?? ""}
BRIEF: ${persona.challenge?.brief.en ?? ""}
CONSTRAINTS: ${persona.challenge?.constraints.map((x) => x.en).join(" | ") ?? ""}
USER NOTE: ${note || "(none)"}

USER DRAFT:
"""
${draft}
"""

Return the JSON critique.`;
}
