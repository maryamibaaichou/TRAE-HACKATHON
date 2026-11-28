import { describe, expect, it } from "vitest";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { scriptedChat, scriptedStudio } from "@/lib/ai/scripted";
import type { Lang } from "@/lib/types";

describe("scripted chat fallback", () => {
  it.each(PERSONAS.map((p) => [p.id, p] as const))(
    "%s replies credibly in both languages",
    (id) => {
      for (const lang of ["zh", "en"] as Lang[]) {
        const result = scriptedChat(id, "你好，我想了解你的时代", lang);
        expect(result.source).toBe("scripted");
        expect(result.speakerId).toBe(id);
        expect(result.reply.length).toBeGreaterThan(30);
        expect(result.followUps).toHaveLength(3);
        if (result.contextCard) {
          expect(result.contextCard.title.length).toBeGreaterThan(0);
          expect(result.contextCard.body.length).toBeGreaterThan(0);
        }
      }
    },
  );

  it("uses persona-specific facts, not invented ones", () => {
    const result = scriptedChat("napoleon", "你真的很矮吗", "en");
    expect(result.contextCard?.title).toContain("height");
    const persona = PERSONA_MAP.napoleon;
    const titles = persona.facts.map((f) => f.title.en);
    expect(titles).toContain(result.contextCard?.title);
  });

  it("admits the weaver is fictional", () => {
    const zh = scriptedChat("artisan", "你是真实存在的历史人物吗？", "zh");
    expect(zh.reply).toContain("虚构");
    const en = scriptedChat("artisan", "Are you a real historical person?", "en");
    expect(en.reply.toLowerCase()).toContain("fictional");
  });

  it("returns a multi-voice group room with disagreement", () => {
    const result = scriptedChat("group", "What do you think about AI?", "en");
    expect(result.speakerId).toBe("group");
    const lines = result.reply.split("\n");
    expect(lines.length).toBeGreaterThanOrEqual(3);
    expect(result.reply).toContain("Confucius");
    expect(result.reply).toContain("Ada Lovelace");
    expect(result.followUps).toHaveLength(3);
  });

  it("does not pretend to be live inference", () => {
    const result = scriptedChat("confucius", "hello", "en");
    expect(result.source).toBe("scripted");
  });
});

describe("scripted studio critique", () => {
  const textPersonas = PERSONAS.filter((p) => p.track === "text");

  it.each(textPersonas.map((p) => [p.id, p] as const))(
    "%s returns a bounded, three-criterion critique",
    (id, persona) => {
      const draft = persona.challenge!.starter.zh;
      for (const lang of ["zh", "en"] as Lang[]) {
        const feedback = scriptedStudio(persona, draft, lang);
        expect(feedback.score).toBeGreaterThanOrEqual(50);
        expect(feedback.score).toBeLessThanOrEqual(95);
        expect(feedback.criteria).toHaveLength(3);
        expect(feedback.coachNote.length).toBeGreaterThan(10);
        expect(feedback.revision.length).toBeGreaterThan(10);
        expect(feedback.source).toBe("scripted");
      }
    },
  );

  it("scores a compliant Napoleon decree above a thin one", () => {
    const persona = PERSONA_MAP.napoleon;
    const good = scriptedStudio(
      persona,
      "第一条：食堂设三道窗口。第二条：每队一名面包官。第三条：插队者次日收盘子。代价：每日多派三人。",
      "zh",
    );
    const thin = scriptedStudio(persona, "大家应该排队。", "zh");
    expect(good.score).toBeGreaterThan(thin.score);
  });
});
