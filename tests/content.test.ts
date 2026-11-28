import { describe, expect, it } from "vitest";

import { PERSONA_MAP } from "@/lib/personas";
import type { Lang } from "@/lib/types";

import {
  DISCOVERIES,
  findMisunderstanding,
  findScenario,
  MISUNDERSTANDINGS,
  postsFor,
  SCENARIOS,
  SOCIAL_POSTS,
  SOURCED_FACTS,
  toChatResult,
  VOICE_CARDS,
} from "@/lib/content";

const LANGS: Lang[] = ["zh", "en"];
const ids = (list: { id: string }[]) => list.map((x) => x.id);

/** Every fact id referenced anywhere must resolve to a sourced entry. */
function expectFact(...refs: (string | undefined)[]) {
  for (const ref of refs) if (ref) expect(SOURCED_FACTS[ref], `missing fact ${ref}`).toBeTruthy();
}

describe("source registry", () => {
  it("has unique ids and a bibliographic record for every fact", () => {
    const all = Object.values(SOURCED_FACTS);
    expect(new Set(ids(all)).size).toBe(all.length);
    for (const f of all) {
      for (const lang of LANGS) {
        expect(f.title[lang].length, `${f.id} title ${lang}`).toBeGreaterThan(3);
        expect(f.body[lang].length, `${f.id} body ${lang}`).toBeGreaterThan(20);
        expect(f.sourceNote[lang].length, `${f.id} note ${lang}`).toBeGreaterThan(3);
      }
      expect(f.source.work.trim().length).toBeGreaterThan(0);
      expect(f.source.locator.trim().length).toBeGreaterThan(1);
      expect(["primary", "scholarly", "traditional"]).toContain(f.basis);
    }
  });
});

describe("scenarios", () => {
  it("ships one per persona, alternating user → persona, ending on the persona", () => {
    expect(SCENARIOS).toHaveLength(6);
    expect(new Set(SCENARIOS.map((s) => s.personaId)).size).toBe(6);
    for (const s of SCENARIOS) {
      s.steps.forEach((step, i) => {
        expect(step.role, `${s.id} step ${i}`).toBe(i % 2 === 0 ? "user" : "persona");
        for (const lang of LANGS) expect(step.text[lang].trim().length, `${s.id} step ${i} ${lang}`).toBeGreaterThan(0);
        expectFact(step.factId);
      });
      expect(s.steps.at(-1)?.role).toBe("persona");
      expect(s.steps[0].text).toEqual(s.opener);
      expect(s.followUps).toHaveLength(3);
      for (const lang of LANGS) {
        expect(s.title[lang]).toBeTruthy();
        expect(s.teach.question[lang]).toBeTruthy();
        expect(s.teach.task[lang]).toBeTruthy();
      }
      expectFact(...s.facts);
    }
  });

  it("routes a persona's opening line to its scenario", () => {
    for (const s of SCENARIOS) {
      for (const lang of LANGS) {
        expect(findScenario(s.personaId, s.opener[lang], lang)?.id).toBe(s.id);
      }
    }
    expect(findScenario("napoleon", SCENARIOS[0].opener.en, "en")).toBeUndefined();
  });
});

describe("misunderstandings", () => {
  const FIRES: Record<string, [string, string]> = {
    "mu-conf-tuition": ["我有助学贷款", "My student loans are huge"],
    "mu-conf-takeout": ["我天天点外卖", "I order food delivery every day"],
    "mu-nap-secondhand": ["我在闲鱼卖二手", "I got this on sale"],
    "mu-nap-block": ["我把她拉黑了", "I blocked him"],
    "mu-nap-meme": ["发个表情包", "Send me a meme"],
    "mu-dufu-fan": ["我在追星", "I am a fangirl"],
    "mu-dufu-crowdfund": ["房租又涨了", "My landlord is raising the rent"],
    "mu-ibn-qr": ["我扫码付钱", "Just scan the QR code"],
    "mu-ibn-bucket": ["这是我的人生清单", "It's on my bucket list"],
    "mu-ada-girls": ["女生学不好数学吗", "People say girls can't do math"],
    "mu-ada-bug": ["我的代码出bug了", "My code keeps crashing"],
    "mu-ada-unfinished": ["分析机造出来了吗", "So was it ever built?"],
    "mu-artisan-undo": ["按Ctrl+Z撤销", "Just hit ctrl-z to undo"],
    "mu-artisan-fastfashion": ["我又买新衣服了", "I love fast fashion"],
    "mu-group-homework": ["作业太多了", "So much homework"],
    "mu-group-nowifi": ["宿舍断网了", "The wifi is down"],
    "mu-group-money": ["妈妈不给我零花钱", "What is money anyway?"],
    "mu-group-nap": ["我又熬夜了", "I pulled an all-nighter"],
  };

  it("has a firing example for every beat, in both languages, on the right target", () => {
    expect(new Set(ids(MISUNDERSTANDINGS)).size).toBe(MISUNDERSTANDINGS.length);
    for (const m of MISUNDERSTANDINGS) {
      const example = FIRES[m.id];
      expect(example, `no firing example for ${m.id}`).toBeDefined();
      (["zh", "en"] as const).forEach((lang, i) => {
        const hit = findMisunderstanding(m.target, example[i], lang);
        expect(hit?.id, `${m.id} ${lang}`).toBe(m.id);
      });
      expectFact(m.factId);
      expect(m.followUps).toHaveLength(3);
      expect(Boolean(m.reply) || m.groupLines?.length === 3, `${m.id} needs a reply or exactly three group lines`).toBe(true);
      if (m.target === "group") expect(m.groupLines?.length).toBe(3);
      else expect(m.reply).toBeTruthy();
    }
  });

  it("never fires on substring decoys — the bug that made 'again' match 'ai'", () => {
    const decoys = [
      "Can you say that again?",
      "Do you have children?",
      "What was the most important place you visited?",
      "Do you like software?",
      "I used to live here",
      "Can you wait while I think?",
      "How are you today?",
      "The ceiling fans are on",
      "He is idle today, an idle question",
    ];
    for (const personaId of Object.keys(PERSONA_MAP) as (keyof typeof PERSONA_MAP)[]) {
      for (const decoy of decoys) {
        expect(findMisunderstanding(personaId, decoy, "en"), `${personaId}: ${decoy}`).toBeUndefined();
        expect(findMisunderstanding("group", decoy, "en"), `group: ${decoy}`).toBeUndefined();
      }
    }
    for (const decoy of ["贵州在哪里", "我喜欢吃法国菜", "真的吗"]) {
      for (const personaId of Object.keys(PERSONA_MAP) as (keyof typeof PERSONA_MAP)[]) {
        expect(findMisunderstanding(personaId, decoy, "zh"), `${personaId}: ${decoy}`).toBeUndefined();
      }
    }
  });

  it("converts to a ChatResult with speaker labels in the group room and a fact card", () => {
    const single = MISUNDERSTANDINGS.find((m) => m.id === "mu-nap-secondhand")!;
    const result = toChatResult(single, "zh");
    expect(result.source).toBe("scripted");
    expect(result.contextCard?.title).toBe(SOURCED_FACTS["nap-louisiana"].title.zh);
    expect(result.followUps).toHaveLength(3);

    const group = MISUNDERSTANDINGS.find((m) => m.id === "mu-group-money")!;
    const lines = toChatResult(group, "en").reply.split("\n");
    expect(lines).toHaveLength(3);
    expect(lines[0].startsWith(`${PERSONA_MAP.ibnbattuta.name.en} — `)).toBe(true);
  });
});

describe("social posts", () => {
  it("gives every persona two posts with a sourced fact and cross-era comments", () => {
    expect(SOCIAL_POSTS).toHaveLength(12);
    for (const personaId of Object.keys(PERSONA_MAP) as (keyof typeof PERSONA_MAP)[]) {
      const posts = postsFor(personaId);
      expect(posts, personaId).toHaveLength(2);
      for (const post of posts) {
        expect(post.fact.id).toBeTruthy();
        expect(post.comments.length).toBeGreaterThanOrEqual(2);
        for (const comment of post.comments) {
          expect(comment.authorId in PERSONA_MAP).toBe(true);
          expect(comment.authorId, "no self-comments").not.toBe(personaId);
        }
      }
    }
    expect(new Set(ids(SOCIAL_POSTS)).size).toBe(12);
  });
});

describe("discoveries", () => {
  it("links cultures with at least two sourced facts each", () => {
    expect(DISCOVERIES.length).toBeGreaterThanOrEqual(8);
    expect(new Set(ids(DISCOVERIES)).size).toBe(DISCOVERIES.length);
    for (const d of DISCOVERIES) {
      expect(d.facts.length, d.id).toBeGreaterThanOrEqual(2);
      expect(d.personas.length).toBeGreaterThan(0);
      for (const lang of LANGS) {
        expect(d.story[lang].length, `${d.id} story ${lang}`).toBeGreaterThan(80);
        expect(d.bridge[lang]).toBeTruthy();
        expect(d.teach.task[lang]).toBeTruthy();
      }
      expectFact(...d.facts);
    }
  });
});

describe("voice cards", () => {
  it("covers every persona with a prompt fragment", () => {
    expect(Object.keys(VOICE_CARDS).sort()).toEqual(Object.keys(PERSONA_MAP).sort());
    for (const card of Object.values(VOICE_CARDS)) {
      expect(card.prompt.length).toBeGreaterThan(200);
      expect(card.always).toHaveLength(3);
      expect(card.never).toHaveLength(3);
    }
  });
});
