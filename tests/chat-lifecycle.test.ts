import { afterEach, describe, expect, it, vi } from "vitest";
import { CHAT_TIMEOUT_MS, requestChat } from "@/lib/chat-client";
import { INFERENCE_TIMEOUT_MS } from "@/lib/ai/provider";
import { runChat } from "@/lib/ai/engine";
import { scriptedChat } from "@/lib/ai/scripted";
import type { ChatRequest } from "@/lib/types";

const request: ChatRequest = {
  target: "ada", lang: "en",
  history: [{ role: "user", text: "Can a machine think?" }],
};
const result = scriptedChat("ada", request.history[0].text, "en");

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("browser chat request contract and deadline", () => {
  it.each(["live", "scripted"])("accepts the flat %s ChatResult", async (source) => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ ...result, source })));
    expect(await requestChat(request, new AbortController().signal)).toMatchObject({
      reply: result.reply, source,
    });
  });

  it.each([
    { result }, { choices: [{ message: { content: "hello" } }] },
    { ...result, reply: "" }, { ...result, reply: { text: "hello" } },
    { ...result, speakerId: "dufu" }, { ...result, source: undefined },
    { ...result, followUps: [{}] }, { ...result, contextCard: { title: {} } },
    { ...result, translation: {} },
  ])("rejects an unusable HTTP 200 body", async (body) => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json(body)));
    await expect(requestChat(request, new AbortController().signal)).rejects.toThrow();
  });

  it.each([500, 503])("rejects HTTP %s", async (status) => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("failure", { status })));
    await expect(requestChat(request, new AbortController().signal)).rejects.toThrow(`HTTP ${status}`);
  });

  it("rejects invalid JSON", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>upstream error</html>")));
    await expect(requestChat(request, new AbortController().signal)).rejects.toThrow();
  });

  it.each(["headers", "body"])("bounds a stalled response at %s even if abort is ignored", async (stage) => {
    vi.useFakeTimers();
    let signal: AbortSignal | undefined;
    vi.stubGlobal("fetch", vi.fn((_url, init) => {
      signal = init.signal;
      return stage === "headers" ? new Promise(() => {}) : Promise.resolve({
        ok: true, json: () => new Promise(() => {}),
      });
    }));
    const assertion = expect(requestChat(request, new AbortController().signal)).rejects.toThrow("timed out");
    await vi.advanceTimersByTimeAsync(CHAT_TIMEOUT_MS);
    await assertion;
    expect(signal?.aborted).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("cancels immediately on reset rather than waiting for the deadline", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const controller = new AbortController();
    const assertion = expect(requestChat(request, controller.signal)).rejects.toThrow("cancelled");
    controller.abort();
    await assertion;
    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("provider deadline to reviewed fallback", () => {
  it.each(["headers", "body"])("returns scripted chat within eight seconds when provider stalls at %s", async (stage) => {
    vi.useFakeTimers();
    vi.stubEnv("OPENAI_API_KEY", "test-key");
    vi.stubGlobal("fetch", vi.fn(() => stage === "headers" ? new Promise(() => {}) : Promise.resolve({
      ok: true, json: () => new Promise(() => {}),
    })));
    const pending = runChat(request);
    await vi.advanceTimersByTimeAsync(INFERENCE_TIMEOUT_MS);
    expect(await pending).toMatchObject({ source: "scripted", speakerId: "ada" });
    expect(vi.getTimerCount()).toBe(0);
  });
});
