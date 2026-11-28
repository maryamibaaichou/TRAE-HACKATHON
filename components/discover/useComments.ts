"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChatResult, Lang, PersonaId } from "@/lib/types";
import { t } from "@/lib/i18n";
import type { FeedPost } from "@/components/discover/feed";
import { memeBrief } from "@/components/discover/memes";
import { authorOf } from "@/components/discover/feed";
import { matchDemoComment } from "@/components/connect/demoScript";

const KEY = "timebridge.comments.v1";

export interface UserComment {
  id: string;
  text: string;
  at: number;
  reply?: { authorId: PersonaId; text: string };
  pending?: boolean;
}

type Store = Record<string, UserComment[]>;

const uid = () => Math.random().toString(36).slice(2, 10);

function load(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    return {};
  }
}

/** Ask the post's author (through the shared /api/chat route) to answer a comment, Moments-style. */
async function askReply(post: FeedPost, replier: PersonaId, comment: string, lang: Lang, memory: string[]): Promise<string> {
  const body = post.body[lang];
  const own = replier === post.authorId;
  const text =
    lang === "zh"
      ? `（这里是朋友圈评论区，不是私聊。）${own ? "你刚发了一条朋友圈" : `你的朋友${authorOf(post.authorId).name.zh}刚发了一条朋友圈（这条不是你发的，是${authorOf(post.authorId).name.zh}发的）`}：「${body}」\n同学在下面评论：「${comment}」\n请像朋友圈里"回复"别人一样，用一两句口语化、俏皮的话回复这条评论。不要提问清单，不要长篇大论。
你最近在刷 2026 年的网络热梗（见下）。如果评论里用了梗，一定要按下面的“接法”接梗（用你自己的口吻，比如对方说 kskbl，你要回 zdjd 或“别骗我，我去看看”），不要装作听不懂，也不要解释梗；没用梗时，合适才自己用一个。
${memeBrief()}`
      : `(This is a Moments comment thread, not a private chat.) ${own ? "You just posted" : `Your friend ${authorOf(post.authorId).name.en} just posted (it is their post, not yours)`}: "${body}"\nThe student commented: "${comment}"\nReply to the comment the way people reply on social media: one or two casual, playful sentences. No lists, no long speech.
You have been reading 2026 Chinese internet memes (below). If the comment uses one, answer with its standard comeback ("接法") in your own voice, e.g. kskbl -> "zdjd?" / "don't lie to me, I'm going to check". Never pretend not to understand and never explain it.
${memeBrief()}`;
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target: replier, history: [{ role: "user", text }], lang, memory }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as ChatResult;
  return data.reply.trim();
}

/** User comments per post, persisted in localStorage, each answered by the post's author. */
export function useComments(lang: Lang, memory: string[]) {
  const [store, setStore] = useState<Store>({});

  /* eslint-disable react-hooks/set-state-in-effect -- one-time sync with localStorage */
  useEffect(() => {
    setStore(load());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const update = useCallback((fn: (s: Store) => Store) => {
    setStore((prev) => {
      const next = fn(prev);
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // storage full or private mode: keep in memory only
      }
      return next;
    });
  }, []);

  const add = useCallback(
    async (post: FeedPost, raw: string) => {
      const text = raw.trim().slice(0, 200);
      if (!text) return;
      const replier: PersonaId = post.replier ?? (post.authorId as PersonaId);
      const c: UserComment = { id: uid(), text, at: Date.now(), pending: true };
      update((s) => ({ ...s, [post.id]: [...(s[post.id] ?? []), c] }));
      let reply: string;
      try {
        const scripted = matchDemoComment(post.id, text);
        if (scripted) {
          await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600));
          reply = scripted;
        } else {
          reply = await askReply(post, replier, text, lang, memory);
        }
      } catch {
        reply = t("errorGeneric", lang);
      }
      update((s) => ({
        ...s,
        [post.id]: (s[post.id] ?? []).map((x) => (x.id === c.id ? { ...x, pending: false, reply: { authorId: replier, text: reply } } : x)),
      }));
    },
    [lang, memory, update],
  );

  return { comments: store, add };
}
