import { PERSONA_MAP } from "@/lib/personas";
import type { ChatResult, ChatTarget, Lang, PersonaId } from "@/lib/types";

import type { Discovery, Misunderstanding, PersonaPost, Scenario, SourcedFact } from "./content.types";
import { toContextCard, toPersonaPost } from "./content.types";
import { DISCOVERIES } from "./discoveries";
import { MISUNDERSTANDINGS } from "./misunderstandings";
import { SOCIAL_POSTS } from "./posts";
import { SCENARIOS, SCENARIOS_BY_PERSONA } from "./scenarios";
import { fact, SOURCED_FACTS } from "./sources";
import { VOICE_CARDS } from "./voiceCards";

export * from "./content.types";
export {
  DISCOVERIES,
  fact,
  factCardFor,
  findMisunderstanding,
  findScenario,
  MISUNDERSTANDINGS,
  postsFor,
  SCENARIOS,
  SCENARIOS_BY_PERSONA,
  SOCIAL_POSTS,
  SOURCED_FACTS,
  toChatResult,
  voicePrompt,
  VOICE_CARDS,
  discoveriesFor,
};
export type { Discovery, Misunderstanding, PersonaPost, SourcedFact };

const pick = <T>(l: { zh: T; en: T }, lang: Lang): T => l[lang];
const nameOf = (id: PersonaId, lang: Lang) => pick(PERSONA_MAP[id].name, lang);

/** Localized fact card for a scripted beat, or undefined when the beat has none. */
function factCardFor(id: string | undefined, lang: Lang): ChatResult["contextCard"] {
  return id ? toContextCard(fact(id), lang) : undefined;
}

/** Misunderstanding → the repository's `ChatResult` (group lines are speaker-labelled). */
function toChatResult(m: Misunderstanding, lang: Lang): ChatResult {
  const reply = m.groupLines
    ? m.groupLines.map((line) => `${nameOf(line.personaId, lang)} — ${pick(line.text, lang)}`).join("\n")
    : pick(m.reply as { zh: string; en: string }, lang);
  return {
    speakerId: m.target,
    reply,
    translation: m.gloss ? pick(m.gloss, lang) : undefined,
    mood: m.mood,
    contextCard: factCardFor(m.factId, lang),
    followUps: m.followUps.map((f) => pick(f, lang)),
    source: "scripted",
  };
}

/** First misunderstanding whose trigger matches, for a persona or the group room. */
function findMisunderstanding(target: ChatTarget, text: string, lang: Lang): Misunderstanding | undefined {
  return MISUNDERSTANDINGS.find((m) => m.target === target &&
    (m.trigger[lang].test(text) || m.trigger[lang === "en" ? "zh" : "en"].test(text)));
}

/** Scenario for this persona whose opening line the text begins with. */
function findScenario(target: ChatTarget, text: string, lang: Lang): Scenario | undefined {
  const list = SCENARIOS_BY_PERSONA[target as PersonaId] ?? [];
  return list.find((s) => {
    return [lang, lang === "en" ? "zh" : "en"].some((language) =>
      normalizeLine(text) === normalizeLine(s.opener[language as Lang]));
  });
}

export const normalizeLine = (text: string) => text.normalize("NFKC").toLowerCase()
  .replace(/[\p{P}\p{S}]/gu, " ").replace(/\s+/g, " ").trim();

/** Every social post for one persona, ready to append to `persona.posts`. */
function postsFor(personaId: PersonaId): PersonaPost[] {
  return SOCIAL_POSTS.filter((p) => p.personaId === personaId).map((p) => toPersonaPost(p, fact(p.factId)));
}

/** Append to the live system prompt so the model keeps the scripted voice. */
function voicePrompt(personaId: PersonaId): string {
  return VOICE_CARDS[personaId].prompt;
}

/** Discoveries that mention a persona — for a “learn more” panel. */
function discoveriesFor(personaId: PersonaId): Discovery[] {
  return DISCOVERIES.filter((d) => d.personas.includes(personaId));
}
