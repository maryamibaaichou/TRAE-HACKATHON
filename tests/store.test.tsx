// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { AppProvider, useApp } from "@/lib/store";

/**
 * Runs the real store through React in a DOM. Regression test for a bug where
 * the first reply of a conversation was discarded as "stale" because the epoch
 * it was compared against had never been written.
 */

type Api = ReturnType<typeof useApp>;

// Node's built-in `localStorage` global is undefined without a file and would
// shadow the DOM one, so the test provides an explicit in-memory store.
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
const storage = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => void storage.set(key, String(value)),
    removeItem: (key: string) => void storage.delete(key),
    clear: () => storage.clear(),
  },
});

const liveReply = (text = "A reply from the persona.") =>
  new Response(
    JSON.stringify({
      speakerId: "ada",
      reply: text,
      mood: "curious",
      followUps: ["q1", "q2", "q3"],
      source: "live",
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );

/** Chat requests stay pending until the test releases them. */
function stubFetch() {
  const pending: Array<{ body: { history: unknown[] }; resolve: (r: Response) => void }> = [];
  const mock = vi.fn((_url: string, init?: RequestInit) => {
    if (init?.method !== "POST") {
      return Promise.resolve(new Response(JSON.stringify({ live: true, engine: "test" })));
    }
    return new Promise<Response>((resolve) => {
      pending.push({ body: JSON.parse(String(init.body)), resolve });
    });
  });
  return { mock, pending, reply: () => pending.shift()?.resolve(liveReply()) };
}

const state: { api: Api | null } = { api: null };
let root: Root | null = null;
let container: HTMLDivElement | null = null;

function Probe() {
  // A test probe: capturing the hook value is the whole purpose of this component.
  // eslint-disable-next-line react-hooks/immutability
  state.api = useApp();
  return null;
}

beforeEach(async () => {
  storage.clear();
  state.api = null;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root?.unmount());
  container?.remove();
  vi.unstubAllGlobals();
});

const mount = () =>
  act(async () => {
    root!.render(
      <AppProvider>
        <Probe />
      </AppProvider>,
    );
  });

const send = (text: string) =>
  act(async () => {
    void state.api!.send("ada", text);
  });

it("does not claim live inference before an actual reply", async () => {
  const { mock } = stubFetch();
  vi.stubGlobal("fetch", mock);
  await mount();
  expect(state.api!.source).toBeNull();
});

it("commits the first reply and clears the thinking state", async () => {
  const { mock, reply } = stubFetch();
  vi.stubGlobal("fetch", mock);
  await mount();
  await send("Can a machine think?");

  expect(state.api!.isThinking("ada")).toBe(true);
  expect(state.api!.messagesFor("ada").at(-1)?.role).toBe("user");

  await act(async () => {
    reply();
  });

  const last = state.api!.messagesFor("ada").at(-1);
  expect(last?.role).toBe("persona");
  expect(last?.text).toBe("A reply from the persona.");
  expect(state.api!.isThinking("ada")).toBe(false);
});

it("discards a reply that arrives after the conversation was reset", async () => {
  const { mock, pending, reply } = stubFetch();
  vi.stubGlobal("fetch", mock);
  await mount();
  await send("a message that will be abandoned");

  await act(async () => {
    state.api!.resetConversation("ada");
  });
  expect(state.api!.isThinking("ada")).toBe(false);
  const fresh = state.api!.messagesFor("ada");

  await act(async () => {
    reply();
  });
  expect(state.api!.messagesFor("ada")).toEqual(fresh);
  expect(state.api!.isThinking("ada")).toBe(false);

  // The next request must be built from the fresh thread, not the abandoned one.
  await send("a new beginning");
  expect(pending.at(-1)?.body.history).toHaveLength(fresh.length + 1);
  expect(JSON.stringify(pending.at(-1)?.body.history)).not.toContain("abandoned");

  await act(async () => {
    reply();
  });
  expect(state.api!.messagesFor("ada").at(-1)?.role).toBe("persona");
});
