"use client";

import type { ChatTarget } from "@/lib/types";
import { PERSONAS } from "@/lib/personas";
import { useApp, GROUP_TITLE } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { Avatar, AvatarStack } from "@/components/discover/Portrait";

function excerpt(text: string | undefined, n = 30): string {
  if (!text) return "";
  const one = text.replace(/\s+/g, " ").trim();
  return one.length > n ? `${one.slice(0, n)}…` : one;
}

/** Group room pinned on top, then six DMs. Becomes a horizontal strip under 900px. */
export function ConversationRail() {
  const { lang, activeTarget, openConversation, messagesFor, isThinking } = useApp();

  const item = (target: ChatTarget, body: React.ReactNode) => {
    const active = activeTarget === target;
    return (
      <button
        key={target}
        type="button"
        onClick={() => openConversation(target)}
        aria-current={active ? "true" : undefined}
        className={`tb-rail-item relative flex shrink-0 items-center gap-3 rounded-sm px-3 py-2.5 text-left transition-colors duration-200 min-[900px]:w-full ${
          active ? "bg-jade/[0.07] text-ink" : "text-ink-soft hover:bg-ivory-deep/50"
        }`}
      >
        <span
          aria-hidden
          className={`absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-gold transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
        />
        {body}
        {isThinking(target) ? (
          <span className="thinking-dot absolute right-2.5 top-2.5 size-2 rounded-full bg-gold" aria-label={t("thinking", lang)} />
        ) : null}
      </button>
    );
  };

  const groupLast = messagesFor("group").at(-1);

  return (
    <nav aria-label={t("conversations", lang)} className="flex flex-col">
      <p className="hidden px-3 pb-2 text-[10.5px] uppercase tracking-[0.32em] text-gold min-[900px]:block">
        {t("conversations", lang)}
      </p>
      <div className="tb-strip flex gap-1 overflow-x-auto pb-1 min-[900px]:flex-col min-[900px]:overflow-visible min-[900px]:pb-0">
        {item(
          "group",
          <>
            <span className="hidden min-[900px]:block">
              <AvatarStack personas={PERSONAS.slice(0, 3)} lang={lang} size={26} />
            </span>
            <span className="min-[900px]:hidden">
              <AvatarStack personas={PERSONAS.slice(0, 2)} lang={lang} size={30} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-[15px] text-ink">{pick(GROUP_TITLE, lang)}</span>
              <span className="hidden truncate text-[12px] text-muted min-[900px]:block">
                {groupLast?.role === "user" ? `${t("you", lang)}${lang === "zh" ? "：" : ": "}` : ""}
                {excerpt(groupLast?.text) || t("groupSub", lang)}
              </span>
            </span>
          </>,
        )}
        <div className="gold-rule mx-3 my-2 hidden min-[900px]:block" />
        {PERSONAS.map((p) => {
          const last = messagesFor(p.id).at(-1);
          return item(
            p.id,
            <>
              <Avatar persona={p} lang={lang} size={38} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="truncate font-display text-[15px] text-ink">{pick(p.name, lang)}</span>
                  <span className="hidden truncate text-[10px] uppercase tracking-[0.16em] text-gold min-[900px]:inline">
                    {p.id === "artisan" ? t("fictionalTag", lang) : t("dmSub", lang)}
                  </span>
                </span>
                <span className="hidden truncate text-[12px] text-muted min-[900px]:block">
                  {last?.role === "user" ? `${t("you", lang)}${lang === "zh" ? "：" : ": "}` : ""}
                  {excerpt(last?.text)}
                </span>
              </span>
            </>,
          );
        })}
      </div>
    </nav>
  );
}
