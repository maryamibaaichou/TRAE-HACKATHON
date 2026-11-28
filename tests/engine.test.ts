/* eslint-disable @typescript-eslint/no-unused-vars -- mock signatures need named params */
import { afterEach, describe, expect, it, vi } from "vitest";
import { runChat, runStudio } from "@/lib/ai/engine";

/** Exercises the live provider path without a real key or network. */

function completion(content: unknown, status = 200) {
  return new Response(
    JSON.stringify({
      choices: [{ message: { role: "assistant", content: JSON.stringify(content) } }],
    }),
    { status, headers: { "Content-Type": "application/json" } },
  );
}

const chatPayload = {
  reply: "Live reply.",
  mood: "warm",
  followUps: ["a", "b", "c"],
  contextCard: { title: "Card", body: "Body" },
};

const studioPayload = {
  score: 84,
  verdict: "verdict",
  criteria: [
    { label: "A", score: 80, comment: "a" },
    { label: "B", score: 84, comment: "b" },
    { label: "C", score: 88, comment: "c" },
  ],
  coachNote: "coach",
  revision: "revision",
};

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("live inference path (mocked provider)", () => {
  it("sends exactly one structured request per turn and reports live", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      completion(chatPayload),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await runChat({
      target: "dufu",
      lang: "en",
      history: [{ role: "user", text: "hello" }],
      memory: ["Name: Lin"],
    });

    expect(result.source).toBe("live");
    expect(result.engine).toContain("openai");
    expect(result.reply).toBe("Live reply.");
    expect(result.contextCard?.title).toBe("Card");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body.messages[0].content).toContain("Du Fu");
    expect(body.messages[0].content).toContain("CURATED FACTS");
    expect(body.messages[0].content).toContain("IDENTITY GUARD");
    expect(body.messages[1].content).toContain("Name: Lin");
  });

  it("routes the group room through the same engine", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      completion({
        reply: "Confucius — one.\nAda Lovelace — two.",
        mood: "amused",
        followUps: ["q"],
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await runChat({
      target: "group",
      lang: "en",
      history: [{ role: "user", text: "What about AI?" }],
    });

    expect(result.source).toBe("live");
    expect(result.speakerId).toBe("group");
    expect(result.reply.split("\n")).toHaveLength(2);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body as string);
    expect(body.messages[0].content).toContain("Room Across Centuries");
  });

  it("returns live studio critiques with three criteria", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
      completion(studioPayload),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await runStudio({
      personaId: "napoleon",
      lang: "en",
      draft: "Article I. Article II. Article III. The cost is three soldiers.",
    });

    expect(result.source).toBe("live");
    expect(result.score).toBe(84);
    expect(result.criteria).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("falls back to a labelled scripted reply when the provider fails", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(async () => completion({}, 500)));

    const result = await runChat({
      target: "napoleon",
      lang: "en",
      history: [{ role: "user", text: "Were you really short?" }],
    });

    expect(result.source).toBe("scripted");
    expect(result.reply.length).toBeGreaterThan(20);
    expect(result.contextCard?.title).toContain("height");
  });

  it("falls back when the model returns unusable output", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => completion("not json at all")),
    );

    const result = await runChat({
      target: "ada",
      lang: "zh",
      history: [{ role: "user", text: "机器能思考吗" }],
    });

    expect(result.source).toBe("scripted");
    expect(result.reply).toMatch(/[\u4e00-\u9fff]/);
  });
});
