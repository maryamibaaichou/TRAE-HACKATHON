"use client";

import type { ReactNode } from "react";
import type { ChatTarget } from "@/lib/types";
import { PERSONAS } from "@/lib/personas";
import { useApp, GROUP_TITLE } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { Avatar, GroupAvatar } from "@/components/discover/Portrait";
import { tx } from "@/components/shell/copy";
import { isVoice } from "@/components/connect/VoiceBubble";

function excerpt(text: string | undefined, n = 28): string {
  if (!text) return "";
  const one = text.replace(/\s+/g, " ").trim();
  return one.length > n ? `${one.slice(0, n)}…` : one;
}

/** WeChat conversation list: pinned group on top, then the six DMs. Horizontal strip under 900px. */
export function ConversationRail() {
  const { lang, activeTarget, openConversation, messagesFor, isThinking } = useApp();
  const colon = lang === "zh" ? "：" : ": ";

  const row = (target: ChatTarget, avatar: ReactNode, name: string, preview: string, tag?: ReactNode, pinned = false) => {
    const active = activeTarget === target;
    const busy = isThinking(target);
    return (
      <button
        key={target}
        type="button"
        onClick={() => openConversation(target)}
        aria-current={active ? "true" : undefined}
        className={`wx-cell relative flex shrink-0 items-center gap-3 px-3 py-2.5 text-left min-[900px]:w-full min-[900px]:px-4 min-[900px]:py-3 ${
          active ? "bg-[#dedede] hover:bg-[#dedede]" : pinned ? "bg-[var(--wx-soft)]" : "bg-white"
        } max-[899px]:flex-col max-[899px]:gap-1 max-[899px]:rounded-lg max-[899px]:px-2 max-[899px]:py-2`}
      >
        <span className="relative">
          {avatar}
          {busy ? <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-white bg-[var(--wx-green)]" aria-label={tx("typing", lang)} /> : null}
        </span>
        <span className="min-w-0 flex-1 max-[899px]:w-[64px] max-[899px]:flex-none max-[899px]:text-center">
          <span className="flex items-center gap-1.5">
            <span className="truncate text-[15.5px] max-[899px]:text-[12px]">{name}</span>
            <span className="max-[899px]:hidden">{tag}</span>
          </span>
          <span className="block truncate text-[13px] text-[var(--wx-faint)] max-[899px]:hidden">
            {busy ? <span className="text-[var(--wx-green)]">{tx("typing", lang)}</span> : preview}
          </span>
        </span>
      </button>
    );
  };

  const groupLast = messagesFor("group").at(-1);
  const preview = (m?: { id: string; role: string; text: string; personaId?: string }) => {
    if (!m) return "";
    if (m.role === "persona" && m.personaId && isVoice(m.id)) return `[${tx("voice", lang)}]`;
    return `${m.role === "user" ? t("you", lang) + colon : ""}${excerpt(m.text)}`;
  };

  return (
    <nav aria-label={t("conversations", lang)} className="tb-strip flex overflow-x-auto bg-white min-[900px]:flex-col min-[900px]:overflow-visible">
      {row(
        "group",
        <GroupAvatar personas={PERSONAS} lang={lang} size={46} />,
        pick(GROUP_TITLE, lang),
        preview(groupLast) || t("groupSub", lang),
        <span className="rounded-[3px] bg-[var(--wx-bg)] px-1 text-[10.5px] text-[var(--wx-sub)]">{tx("pinned", lang)}</span>,
        true,
      )}
      {PERSONAS.map((p) =>
        row(
          p.id,
          <Avatar persona={p} lang={lang} size={46} />,
          pick(p.name, lang),
          preview(messagesFor(p.id).at(-1)),
          p.id === "artisan" ? (
            <span className="rounded-[3px] bg-[#fdf1e0] px-1 text-[10.5px] text-[var(--wx-amber)]">{t("fictionalTag", lang)}</span>
          ) : undefined,
        ),
      )}
    </nav>
  );
}
