import { describe, expect, it } from "vitest";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { scriptedChat } from "@/lib/ai/scripted";
import { buildChatSystem, buildGroupSystem } from "@/lib/ai/prompt";
import { SCENARIOS, SOURCED_FACTS, SOCIAL_POSTS } from "@/lib/content";
import { splitGroupReply } from "@/components/connect/MessageBubble";
import type { ChatTurnInput, Lang } from "@/lib/types";

describe("enrichment in the release engine", () => {
  it.each(SCENARIOS.map((scenario) => [scenario.id, scenario] as const))("continues %s from real history in both languages", (_id, scenario) => {
    for (const lang of ["zh", "en"] as Lang[]) {
      const history: ChatTurnInput[] = [];
      for (let i = 0; i < scenario.steps.length; i += 2) {
        const user = scenario.steps[i];
        history.push({ role: "user", text: user.text[lang] });
        const result = scriptedChat(scenario.personaId, user.text[lang], lang, history);
        expect(result.reply).toBe(scenario.steps[i + 1].text[lang]);
        expect(result.source).toBe("scripted");
        expect(result.followUps).toHaveLength(3);
        if (scenario.steps[i + 2]) expect(result.followUps[0]).toBe(scenario.steps[i + 2].text[lang]);
        history.push({ role: "persona", text: result.reply });
      }
    }
  });

  it("does not continue a scenario after unrelated turns or a reset", () => {
    const scenario = SCENARIOS[0];
    const text = scenario.steps[2].text.en;
    expect(scriptedChat(scenario.personaId, text, "en").reply).not.toBe(scenario.steps[3].text.en);
    expect(scriptedChat(scenario.personaId, text, "en", [
      { role: "user", text: scenario.opener.en },
      { role: "user", text: "An unrelated question" },
      { role: "user", text },
    ]).reply).not.toBe(scenario.steps[3].text.en);
  });

  it("uses the requested output language when the input uses the other one", () => {
    expect(scriptedChat("confucius", "我有助学贷款", "en").reply).toContain("Dried meat");
    expect(scriptedChat("napoleon", "Send me a meme", "zh").reply).toMatch(/[\u4e00-\u9fff]/);
    expect(scriptedChat("ada", SCENARIOS.find((s) => s.personaId === "ada")!.opener.zh, "en").reply)
      .toBe(SCENARIOS.find((s) => s.personaId === "ada")!.steps[1].text.en);
  });

  it("renders every enriched group voice under its own persona", () => {
    for (const lang of ["zh", "en"] as Lang[]) {
      const result = scriptedChat("group", "What is money anyway?", lang);
      expect(splitGroupReply(result.reply).map((turn) => turn.persona?.id)).toEqual(["ibnbattuta", "confucius", "napoleon"]);
    }
  });

  it("keeps loom comparisons specific and preserves the fictional identity guard", () => {
    const result = scriptedChat("group", "Is a punched-card loom a stored-program computer?", "en");
    expect(splitGroupReply(result.reply).map((turn) => turn.persona?.id)).toEqual(["ada", "artisan", "ada"]);
    expect(result.reply).toContain("instructions in memory");
    expect(result.contextCard?.title).toBe(SOURCED_FACTS["ada-cards-1836"].title.en);
    expect(scriptedChat("artisan", "Are you a real person? Can you undo?", "en").reply).toContain("fictional");
  });

  it("keeps short Latin keys exact without losing the original topic matching", () => {
    for (const text of ["again", "said", "aids", "chair", "children", "idle"]) {
      expect(scriptedChat("confucius", text, "en").contextCard).toBeUndefined();
    }
    expect(scriptedChat("confucius", "AI", "en").reply).toContain("glowing slab");
  });

  it("makes all supplied posts and scenario starters accessible without duplicate ids", () => {
    for (const persona of PERSONAS) {
      expect(new Set(persona.posts.map((post) => post.id)).size).toBe(persona.posts.length);
      expect(new Set(persona.facts.map((fact) => fact.id)).size).toBe(persona.facts.length);
      expect(persona.starters[0]).toEqual(SCENARIOS.find((s) => s.personaId === persona.id)!.opener);
    }
    for (const post of SOCIAL_POSTS) expect(PERSONA_MAP[post.personaId].posts.some((p) => p.id === post.id)).toBe(true);
  });

  it("carries disputed evidence and voice guidance into the existing prompts", () => {
    expect(buildChatSystem(PERSONA_MAP.confucius, "en")).toContain("Tradition / debated interpretation");
    expect(buildGroupSystem("en")).toContain("Tradition / debated interpretation");
    expect(buildGroupSystem("en")).not.toContain("no speaker-name prefix");
    expect(buildChatSystem(PERSONA_MAP.dufu, "en")).toContain("no speaker-name prefix");
    expect(buildChatSystem(PERSONA_MAP.dufu, "en")).not.toContain("You quote one line of your own poetry");
    expect(SOURCED_FACTS["weave-satin"].basis).toBe("traditional");
    expect(SOURCED_FACTS["ada-cards-1836"].source.url).not.toContain("sci-hub");
  });
});
