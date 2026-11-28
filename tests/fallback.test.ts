import { describe, expect, it } from "vitest";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { RUBRIC } from "@/lib/ai/prompt";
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
    const titles = PERSONA_MAP.napoleon.facts.map((f) => f.title.en);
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
    expect(result.reply.split("\n").length).toBeGreaterThanOrEqual(3);
    expect(result.reply).toContain("Confucius");
    expect(result.reply).toContain("Ada Lovelace");
    expect(result.followUps).toHaveLength(3);
  });

  it("does not pretend to be live inference", () => {
    const result = scriptedChat("confucius", "hello", "en");
    expect(result.source).toBe("scripted");
  });
});

describe("scripted keyword matching", () => {
  it("does not match short Latin keys inside longer words", () => {
    // "said" must not trigger the "ai" beat.
    const result = scriptedChat("confucius", "I said hello to my neighbour", "en");
    expect(result.reply).toContain("in a hurry");
    expect(result.contextCard).toBeUndefined();
  });

  it('does not match "war" inside "warm"', () => {
    const result = scriptedChat("napoleon", "It was warm yesterday", "en");
    expect(result.reply).not.toContain("Ambition");
  });

  it("matches inflected forms at word boundaries", () => {
    const result = scriptedChat("napoleon", "Were you defeated at Waterloo?", "en");
    expect(result.reply).toContain("mud");
  });

  it("prefers the strongest beat over the first listed one", () => {
    const result = scriptedChat("dufu", "How do I write a poem?", "en");
    expect(result.reply).toContain("most concrete thing");
  });

  it("routes the group room by topic", () => {
    const ai = scriptedChat("group", "What do you think about AI?", "en");
    expect(ai.reply).toContain("calculate");
    const food = scriptedChat("group", "我们今天去食堂吃饭", "zh");
    expect(food.reply).toContain("市场");
  });

  it("falls back when nothing matches", () => {
    const result = scriptedChat("ibnbattuta", "Nice weather today", "en");
    expect(result.reply).toContain("opens first");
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

  it.each(PERSONAS.map((p) => [p.id, p] as const))(
    "%s shows rubric labels in the UI language",
    (id, persona) => {
      const en = scriptedStudio(persona, "A draft long enough to be reviewed properly.", "en");
      expect(en.criteria.map((c) => c.label)).toEqual(RUBRIC[id].map((l) => l.en));
      const zh = scriptedStudio(persona, "这一段草稿已经足够长，可以认真评一评了。", "zh");
      expect(zh.criteria.map((c) => c.label)).toEqual(RUBRIC[id].map((l) => l.zh));
    },
  );

  it("gives English feedback with no Chinese labels or comments", () => {
    const feedback = scriptedStudio(PERSONA_MAP.napoleon, "Article I. Article II. Article III. The cost is three soldiers.", "en");
    const text = [feedback.verdict, feedback.coachNote, ...feedback.criteria.flatMap((c) => [c.label, c.comment])].join(" ");
    expect(text).not.toMatch(/[\u4e00-\u9fff]/);
  });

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
