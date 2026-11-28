import { afterEach, describe, expect, it, vi } from "vitest";
/* eslint-disable @typescript-eslint/no-unused-vars -- mock signatures need named params */
import { runChat, runStudio } from "@/lib/ai/engine";
import { PERSONA_MAP } from "@/lib/personas";
import { SCENARIOS } from "@/lib/content/scenarios";
import type { ChatTurnInput } from "@/lib/types";

/** Exercises the live provider path without a real key or network. */

function completion(content: unknown, status = 200) {
  return new Response(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content: JSON.stringify(content) } }],
    }),
    { status, headers: { "Content-Type": "application/json" } },
  );
}

/** The JSON body of the first request a mocked fetch received. */
function requestBody(mock: unknown): { messages: { content: string }[] } {
  const init = (mock as { mock: { calls: unknown[][] } }).mock.calls[0][1] as RequestInit;
  return JSON.parse(init.body as string);
}

function live(fetchMock: ReturnType<typeof vi.fn>, payload: unknown, lang: "zh" | "en" = "en") {
  vi.stubEnv("OPENAI_API_KEY", "test-key");
  vi.stubGlobal("fetch", fetchMock);
  return runChat({
    target: "dufu",
    lang,
    history: [{ role: "user", text: "hello" }],
    memory: ["Name: Lin"],
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("live inference path (mocked provider)", () => {
  it("uses offered starters and reviewed scenario turns without requesting live inference", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    for (const scenario of SCENARIOS) {
      for (const lang of ["zh", "en"] as const) {
        const history: ChatTurnInput[] = [];
        for (let i = 0; i < scenario.steps.length; i += 2) {
          history.push({ role: "user", text: scenario.steps[i].text[lang] });
          const result = await runChat({ target: scenario.personaId, lang, history });
          expect(result.source).toBe("scripted");
          expect(result.reply).toBe(scenario.steps[i + 1].text[lang]);
          history.push({ role: "persona", text: result.reply });
        }
      }
    }
    for (const persona of Object.values(PERSONA_MAP)) {
      for (const starter of persona.starters) {
        for (const lang of ["zh", "en"] as const) {
          const result = await runChat({ target: persona.id, lang, history: [{ role: "user", text: starter[lang] }] });
          expect(result.source).toBe("scripted");
          expect(result.reply.length).toBeGreaterThan(12);
        }
      }
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("resolves enriched fact ids from curated content while ignoring model card text", async () => {
    const fetchMock = vi.fn(async () => completion({
      reply: "A poem can leave a record of asking, without proving the gift arrived.",
      factRef: "dufu-seedlings", contextCard: { title: "Invented", body: "Model text" },
    }));
    const result = await live(fetchMock, null);
    const fact = PERSONA_MAP.dufu.facts.find((item) => item.id === "dufu-seedlings")!;
    expect(result.source).toBe("live");
    expect(result.contextCard?.body).toBe(fact.body.en);
    expect(result.contextCard?.sourceNote).toContain("Text / object evidence");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("sends exactly one structured request per turn and reports live", async () => {
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      completion({ reply: "A live reply from the poet.", mood: "warm", followUps: ["a", "b", "c"] }),
    );
    const result = await live(fetchMock, null);

    expect(result.source).toBe("live");
    expect(result.reply).toBe("A live reply from the poet.");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const body = requestBody(fetchMock);
    expect(body.messages[0].content).toContain("Du Fu");
    expect(body.messages[0].content).toContain("CURATED FACTS");
    expect(body.messages[0].content).toContain("IDENTITY GUARD");
    expect(body.messages[0].content).toContain("NEVER cite, invent or imply a source");
    expect(body.messages[1].content).toContain("Name: Lin");
  });

  it("renders a fact card from the curated dataset, in the UI language", async () => {
    const fetchMock = vi.fn(async () =>
      completion({ reply: "A live reply from the poet.", mood: "warm", factRef: "du-1" }),
    );
    const en = await live(fetchMock, null, "en");
    const curated = PERSONA_MAP.dufu.facts[0];
    expect(en.contextCard).toEqual({
      title: curated.title.en,
      body: curated.body.en,
      year: curated.year,
      sourceNote: curated.sourceNote?.en,
    });

    const zhFetch = vi.fn(async () =>
      completion({ reply: "诗人给了一句活的回答。", mood: "warm", factRef: "du-1" }),
    );
    const zh = await live(zhFetch, null, "zh");
    expect(zh.contextCard?.title).toBe(curated.title.zh);
    expect(zh.contextCard?.body).toBe(curated.body.zh);
  });

  it("accepts an English answer containing a remembered Chinese name", async () => {
    const reply = "Your name is 林桥 — you introduced yourself as 我叫林桥. What are you studying?";
    const fetchMock = vi.fn(async () => completion({ reply, mood: "warm" }));
    const result = await live(fetchMock, null, "en");
    expect(result.source).toBe("live");
    expect(result.reply).toBe(reply);
  });

  it("rejects a Chinese direct reply when English was requested", async () => {
    const fetchMock = vi.fn(async () => completion({ reply: "你叫林桥，你是成都的大学生。今天想聊些什么？" }));
    const result = await live(fetchMock, null, "en");
    expect(result.source).toBe("scripted");
  });

  it("never shows a fact card written by the model", async () => {
    const fetchMock = vi.fn(async () =>
      completion({
        reply: "A live reply from the poet.",
        mood: "warm",
        contextCard: {
          title: "Invented card",
          body: "Du Fu taught 300 children here.",
          sourceNote: "According to the Ming chronicle, p. 12",
        },
      }),
    );
    const result = await live(fetchMock, null);
    expect(result.source).toBe("live");
    expect(result.contextCard).toBeUndefined();
    expect(JSON.stringify(result)).not.toContain("Invented card");
  });

  it("drops a fact reference that is not in the curated list", async () => {
    const fetchMock = vi.fn(async () =>
      completion({ reply: "A live reply from the poet.", mood: "warm", factRef: "du-99" }),
    );
    const result = await live(fetchMock, null);
    expect(result.contextCard).toBeUndefined();
  });

  it("resolves persona-qualified and bare ids in the group room", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const byId = vi.fn(async () =>
      completion({
        reply: "Ada Lovelace — One.\nNapoleon Bonaparte — Two.",
        mood: "amused",
        factRef: "ada:ada-1",
      }),
    );
    vi.stubGlobal("fetch", byId);
    const result = await runChat({
      target: "group",
      lang: "en",
      history: [{ role: "user", text: "What about AI?" }],
    });
    expect(result.source).toBe("live");
    expect(result.contextCard?.title).toBe(PERSONA_MAP.ada.facts[0].title.en);
    expect(result.reply.split("\n")).toHaveLength(2);

    const body = requestBody(byId);
    expect(body.messages[0].content).toContain("Room Across Centuries");
    expect(body.messages[0].content).toContain("ada:ada-1");
  });

  it("strips a speaker prefix and URLs and keeps only speaker lines in group mode", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        completion({
          reply: "Here you go:\nConfucius — One thought.\nAda Lovelace: Two thoughts.\nA closing aside.",
          mood: "warm",
        }),
      ),
    );
    const result = await runChat({
      target: "group",
      lang: "en",
      history: [{ role: "user", text: "hello" }],
    });
    expect(result.reply).toBe("Confucius — One thought.\nAda Lovelace — Two thoughts.");
  });

  it("strips fact ids and speaker prefixes from spoken text", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        completion({
          reply: "Napoleon: I was no shorter than a grenadier of my Guard [nap-2]. How tall are you?",
          mood: "stern",
          factRef: "nap-2",
        }),
      ),
    );
    const result = await runChat({
      target: "napoleon",
      lang: "en",
      history: [{ role: "user", text: "Was your height measured differently across borders?" }],
    });
    expect(result.source).toBe("live");
    expect(result.reply).toBe("I was no shorter than a grenadier of my Guard. How tall are you?");
    expect(result.contextCard?.title).toBe(PERSONA_MAP.napoleon.facts[1].title.en);
  });

  it("removes registry ids from group prose while retaining its curated card", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(async () => completion({
      reply: "Confucius — Let us hear both students (confucius:conf-tuition, confucius:conf-same-question).\nNapoleon Bonaparte — Citizen, compare the measures (napoleon:nap-metre, napoleon:nap-spy).",
      factRef: "confucius:conf-tuition",
    })));
    const result = await runChat({ target: "group", lang: "en", history: [{ role: "user", text: "Discuss learning" }] });
    expect(result.source).toBe("live");
    expect(result.reply).not.toMatch(/conf-tuition|conf-same-question|nap-metre|nap-spy|\(\s*,/);
    expect(result.reply.split("\n")).toHaveLength(2);
    expect(result.contextCard?.title).toBe(PERSONA_MAP.confucius.facts.find((fact) => fact.id === "conf-tuition")!.title.en);
  });

  it("accepts a plain-prose reply when the model skips the JSON contract", async () => {
    const fetchMock = vi.fn(async () => completion("The poet answers without any JSON at all."));
    const result = await live(fetchMock, null);
    expect(result.source).toBe("live");
    expect(result.reply).toBe("The poet answers without any JSON at all.");
  });
});

describe("runtime validation falls back to the labelled script", () => {
  it.each([
    ["provider error", () => completion({}, 500)],
    ["unusable output", () => completion("not json at all")],
    [
      "wrong language for an English UI",
      () => completion({ reply: "诗人用中文回答了这个问题。", mood: "warm" }),
    ],
    [
      "reply containing a link",
      () => completion({ reply: "See https://example.example/dufu for the real story." }),
    ],
    ["single-voice group reply", () => completion({ reply: "Confucius — only one speaker" })],
  ])("%s", async (_name, respond) => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async () => respond());
    vi.stubGlobal("fetch", fetchMock);

    const result = await runChat({
      target: "group",
      lang: "en",
      history: [{ role: "user", text: "What about AI?" }],
    });

    expect(result.source).toBe("scripted");
    expect(result.reply.length).toBeGreaterThan(20);
    expect(result.followUps).toHaveLength(3);
  });
});

describe("live studio critique", () => {
  const draft = "Article I. Article II. Article III. The cost is three soldiers.";

  it("always uses the rubric labels in the UI language", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      completion({
        score: 84,
        verdict: "verdict",
        criteria: [
          { label: "目标清晰", score: 80, comment: "a" },
          { label: "made up", score: 84, comment: "b" },
          { label: "C", score: 88, comment: "c" },
        ],
        coachNote: "coach",
        revision: "revision",
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const en = await runStudio({ personaId: "napoleon", lang: "en", draft });
    expect(en.source).toBe("live");
    expect(en.criteria.map((c) => c.label)).toEqual([
      "Clear objective",
      "Three executable measures",
      "The cost is named",
    ]);
    const body = requestBody(fetchMock);
    expect(body.messages[0].content).toContain(
      "Clear objective | Three executable measures | The cost is named",
    );

    const zh = await runStudio({ personaId: "napoleon", lang: "zh", draft });
    expect(zh.criteria.map((c) => c.label)).toEqual(["目标清晰", "三条措施可执行", "代价写得出来"]);
  });

  it("enforces score bounds and the request count", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async () =>
      completion({
        score: 250,
        verdict: "verdict",
        criteria: [{ label: "A", score: -3, comment: "a" }],
        coachNote: "coach",
        revision: "revision",
      }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const result = await runStudio({ personaId: "napoleon", lang: "en", draft });
    expect(result.source).toBe("live");
    expect(result.score).toBe(100);
    expect(result.criteria[0].score).toBe(0);
    expect(result.criteria).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("falls back to the scripted critique when the live one is unusable", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(async () => completion({})));
    const result = await runStudio({ personaId: "napoleon", lang: "en", draft });
    expect(result.source).toBe("scripted");
    expect(result.criteria.map((c) => c.label)).toEqual([
      "Clear objective",
      "Three executable measures",
      "The cost is named",
    ]);
  });
});
