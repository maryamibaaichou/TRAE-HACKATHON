"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  ChatMessage,
  ChatResult,
  ChatTarget,
  Lang,
  MemoryNote,
  PersonaId,
  ScreenId,
} from "@/lib/types";
import { PERSONAS, GROUP_TITLE, GROUP_INTRO } from "@/lib/personas";
import { extractMemory, mergeMemory, memoryToPrompt } from "@/lib/memory";
import { t } from "@/lib/i18n";

const STORAGE_KEY = "timebridge.state.v1";

type Conversations = Partial<Record<ChatTarget, ChatMessage[]>>;

const uid = () => Math.random().toString(36).slice(2, 10);

function greetingFor(id: PersonaId, lang: Lang): ChatMessage {
  const p = PERSONAS.find((x) => x.id === id)!;
  return {
    id: `greet-${id}`,
    role: "persona",
    personaId: id,
    text: p.greeting[lang],
    createdAt: 0,
  };
}

function seedConversations(lang: Lang): Conversations {
  const out: Conversations = {};
  for (const p of PERSONAS) out[p.id] = [greetingFor(p.id, lang)];
  out.group = [
    {
      id: "greet-group-1",
      role: "persona",
      personaId: "confucius",
      text:
        lang === "zh"
          ? "诸位远客，先通姓名，再论是非。"
          : "Let us give names before we argue.",
      createdAt: 0,
    },
    {
      id: "greet-group-2",
      role: "persona",
      personaId: "ada",
      text:
        lang === "zh"
          ? "我带了一叠打孔卡片。有人会说这是编织。"
          : "I brought a deck of punched cards. Someone will call it knitting.",
      createdAt: 0,
    },
    {
      id: "greet-group-3",
      role: "persona",
      personaId: "napoleon",
      text:
        lang === "zh"
          ? "那就把它记作一个补给问题。"
          : "Then log it as a supply problem.",
      createdAt: 0,
    },
  ];
  return out;
}

interface AppState {
  ready: boolean;
  lang: Lang;
  setLang: (lang: Lang) => void;
  screen: ScreenId;
  setScreen: (screen: ScreenId) => void;
  activeTarget: ChatTarget;
  openConversation: (target: ChatTarget) => void;
  conversations: Conversations;
  messagesFor: (target: ChatTarget) => ChatMessage[];
  send: (target: ChatTarget, text: string) => Promise<void>;
  isThinking: (target: ChatTarget) => boolean;
  source: "live" | "scripted" | null;
  memory: MemoryNote[];
  clearMemory: () => void;
  resetConversation: (target: ChatTarget) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [lang, setLangState] = useState<Lang>("zh");
  const [screen, setScreen] = useState<ScreenId>("discover");
  const [activeTarget, setActiveTarget] = useState<ChatTarget>("confucius");
  const [conversations, setConversations] = useState<Conversations>(() =>
    seedConversations("zh"),
  );
  const [thinking, setThinking] = useState<Partial<Record<ChatTarget, boolean>>>({});
  const [source, setSource] = useState<"live" | "scripted" | null>(null);
  /** Bumped on reset so an in-flight reply is discarded instead of landing in the new thread. */
  const epochRef = useRef<Partial<Record<ChatTarget, number>>>({});
  const [memory, setMemory] = useState<MemoryNote[]>([]);

  const convRef = useRef(conversations);
  const memoryRef = useRef(memory);
  const langRef = useRef(lang);

  useEffect(() => {
    convRef.current = conversations;
  }, [conversations]);
  useEffect(() => {
    memoryRef.current = memory;
  }, [memory]);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  // Hydrate from localStorage (client only).
  /* eslint-disable react-hooks/set-state-in-effect -- one-time sync with an external store */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          lang?: Lang;
          conversations?: Conversations;
          memory?: MemoryNote[];
        };
        const nextLang = saved.lang === "en" ? "en" : "zh";
        setLangState(nextLang);
        langRef.current = nextLang;
        setConversations(saved.conversations ?? seedConversations(nextLang));
        setMemory(Array.isArray(saved.memory) ? saved.memory : []);
      }
    } catch {
      // Corrupt storage should never block the demo.
    }
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Persist.
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ lang, conversations, memory }),
      );
    } catch {
      // Quota or private mode: ignore.
    }
  }, [ready, lang, conversations, memory]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  // Show which engine is answering before the first reply, so a scripted
  // demo is labelled from the start rather than only after one message.
  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    fetch("/api/chat")
      .then((res) => (res.ok ? res.json() : null))
      .then((status: { live?: boolean } | null) => {
        if (!cancelled && status) setSource(status.live ? "live" : "scripted");
      })
      .catch(() => {
        /* status is cosmetic: a failed probe leaves the label hidden */
      });
    return () => {
      cancelled = true;
    };
  }, [ready]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    langRef.current = next;
    // Re-translate untouched opening greetings.
    setConversations((prev) => {
      const out: Conversations = { ...prev };
      for (const p of PERSONAS) {
        const msgs = out[p.id];
        if (msgs?.length === 1 && msgs[0].id.startsWith("greet-")) {
          out[p.id] = [greetingFor(p.id, next)];
        }
      }
      return out;
    });
  }, []);

  const openConversation = useCallback((target: ChatTarget) => {
    setActiveTarget(target);
    setScreen("connect");
  }, []);

  const messagesFor = useCallback(
    (target: ChatTarget) => conversations[target] ?? [],
    [conversations],
  );

  const isThinking = useCallback(
    (target: ChatTarget) => Boolean(thinking[target]),
    [thinking],
  );

  /** Single writer for a conversation: keeps the ref and React state in step. */
  const commit = useCallback((target: ChatTarget, msgs: ChatMessage[]) => {
    convRef.current = { ...convRef.current, [target]: msgs };
    setConversations((prev) => ({ ...prev, [target]: msgs }));
  }, []);

  const send = useCallback(async (target: ChatTarget, raw: string) => {
    const text = raw.trim().slice(0, 600);
    if (!text) return;

    const userMsg: ChatMessage = {
      id: uid(),
      role: "user",
      text,
      createdAt: Date.now(),
    };

    const withUser = [...(convRef.current[target] ?? []), userMsg];
    commit(target, withUser);
    setThinking((prev) => ({ ...prev, [target]: true }));
    // Every send starts a new epoch and writes it into the ref, so the
    // "was this thread reset meanwhile?" check below compares real numbers.
    const epoch = (epochRef.current[target] ?? 0) + 1;
    epochRef.current = { ...epochRef.current, [target]: epoch };

    const history = withUser.slice(-16).map((m) => ({
      role: m.role,
      personaId: m.personaId,
      text: m.text,
    }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target,
          history,
          lang: langRef.current,
          memory: memoryToPrompt(memoryRef.current),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as ChatResult;
      // The thread was reset while this request was in flight: discard the reply.
      if (epochRef.current[target] !== epoch) return;

      const personaMsg: ChatMessage = {
        id: uid(),
        role: "persona",
        personaId:
          data.speakerId && data.speakerId !== "group"
            ? (data.speakerId as PersonaId)
            : undefined,
        text: data.reply,
        translation: data.translation,
        mood: data.mood,
        contextCard: data.contextCard,
        followUps: data.followUps,
        source: data.source,
        createdAt: Date.now(),
      };
      commit(target, [...(convRef.current[target] ?? []), personaMsg]);
      setSource(data.source);
    } catch {
      if (epochRef.current[target] !== epoch) return;
      const fallback: ChatMessage = {
        id: uid(),
        role: "persona",
        personaId: target !== "group" ? (target as PersonaId) : undefined,
        text: t("errorGeneric", langRef.current),
        source: "scripted",
        createdAt: Date.now(),
      };
      commit(target, [...(convRef.current[target] ?? []), fallback]);
    } finally {
      // Do not clear "thinking" for a newer request started after a reset.
      if (epochRef.current[target] === epoch) {
        setThinking((prev) => ({ ...prev, [target]: false }));
      }
    }

    const note = extractMemory(text);
    if (note) {
      setMemory((prev) => mergeMemory(prev, note));
    }
  }, [commit]);

  const clearMemory = useCallback(() => setMemory([]), []);

  const resetConversation = useCallback(
    (target: ChatTarget) => {
      epochRef.current = { ...epochRef.current, [target]: (epochRef.current[target] ?? 0) + 1 };
      commit(target, seedConversations(langRef.current)[target] ?? []);
      setThinking((prev) => ({ ...prev, [target]: false }));
    },
    [commit],
  );

  const value = useMemo<AppState>(
    () => ({
      ready,
      lang,
      setLang,
      screen,
      setScreen,
      activeTarget,
      openConversation,
      conversations,
      messagesFor,
      send,
      isThinking,
      source,
      memory,
      clearMemory,
      resetConversation,
    }),
    [
      ready,
      lang,
      setLang,
      screen,
      activeTarget,
      openConversation,
      conversations,
      messagesFor,
      send,
      isThinking,
      source,
      memory,
      clearMemory,
      resetConversation,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

export { GROUP_TITLE, GROUP_INTRO };
