// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useComments } from "@/components/discover/useComments";
import { FUN_POSTS } from "@/components/discover/feed";

type Comments = ReturnType<typeof useComments>;
const state: { current: Comments | null } = { current: null };
const saved = new Map<string, string>();
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
  getItem: (key: string) => saved.get(key) ?? null,
  setItem: (key: string, value: string) => void saved.set(key, value),
} });
let root: Root;
let container: HTMLDivElement;
function Probe() {
  // eslint-disable-next-line react-hooks/immutability -- capture the hook's public contract
  state.current = useComments("en", []);
  return null;
}
const post = FUN_POSTS[0]; // The guest's reply is delegated to Du Fu.
const latest = () => state.current!.comments[post.id]?.at(-1);
const mount = async () => { await act(async () => root.render(<Probe />)); };
const send = async () => { await act(async () => { void state.current!.add(post, "Why invite the moon?"); }); };
beforeEach(() => {
  saved.clear(); state.current = null;
  container = document.createElement("div"); document.body.append(container);
  root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount()); container.remove();
  vi.unstubAllGlobals(); vi.useRealTimers();
});

it("keeps actual reply provenance and the guest's designated speaker", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({
    speakerId: "dufu", reply: "The moon is a patient companion.", source: "live", followUps: [],
  }))));
  await mount(); await send();
  expect(latest()?.pending).toBe(false);
  expect(latest()?.reply).toEqual({ authorId: "dufu", text: "The moon is a patient companion.", source: "live" });
});

it("recovers from a malformed HTTP 200 instead of leaving a pending comment", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ reply: 123 }))));
  await mount(); await send();
  expect(latest()?.pending).toBe(false);
  expect(latest()?.reply?.source).toBe("scripted");
});

it("bounds a stalled comment response with the shared ten-second client deadline", async () => {
  vi.useFakeTimers();
  vi.stubGlobal("fetch", vi.fn(() => new Promise<Response>(() => {})));
  await mount(); await send();
  expect(latest()?.pending).toBe(true);
  await act(async () => { await vi.advanceTimersByTimeAsync(10_000); });
  expect(latest()?.pending).toBe(false);
  expect(latest()?.reply?.source).toBe("scripted");
});

it("clears interrupted pending flags on reload and drops invalid saved speakers", async () => {
  saved.set("timebridge.comments.v1", JSON.stringify({ [post.id]: [
    { id: "old", text: "A saved comment", at: 1, pending: true,
      reply: { authorId: "unknown", text: "Invalid speaker" } },
    { text: "Missing identity and timestamp" },
  ] }));
  await mount();
  expect(state.current!.comments[post.id]).toEqual([{ id: "old", text: "A saved comment", at: 1, pending: false }]);
});

it("labels a prepared demo comment as scripted in the selected UI language", async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  await mount();
  await act(async () => { await state.current!.add(post, "这个角度，中国人能飞"); });
  expect(latest()?.reply?.source).toBe("scripted");
  expect(latest()?.reply?.text).toContain("Taibai");
  expect(latest()?.pending).toBe(false);
  expect(fetchMock).not.toHaveBeenCalled();
});
