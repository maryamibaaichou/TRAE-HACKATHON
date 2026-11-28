"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import type { ChatTarget, L, Lang } from "@/lib/types";
import { PERSONAS, PERSONA_MAP, GROUP_INTRO } from "@/lib/personas";
import { useApp, GROUP_TITLE } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { Avatar, AvatarStack } from "@/components/discover/Portrait";
import { MessageBubble } from "@/components/connect/MessageBubble";
import { GROUP_STARTERS, tx } from "@/components/shell/copy";

function SourceBadge({ lang, source }: { lang: Lang; source?: "live" | "scripted" }) {
  if (!source) return null;
  const live = source === "live";
  return (
    <span
      title={t(live ? "liveNote" : "scriptedNote", lang)}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] tracking-[0.08em] ${
        live ? "border-jade/35 bg-jade/5 text-jade" : "border-gold/45 bg-gold/10 text-[#8a6630]"
      }`}
    >
      <span className={`size-1.5 rounded-full ${live ? "bg-jade" : "bg-gold"}`} aria-hidden />
      {t(live ? "live" : "scripted", lang)}
    </span>
  );
}

export function ChatThread({ target }: { target: ChatTarget }) {
  const { lang, messagesFor, send, isThinking, resetConversation } = useApp();
  const messages = messagesFor(target);
  const source = [...messages].reverse().find((message) => message.source)?.source;
  const thinking = isThinking(target);
  const persona = target === "group" ? null : PERSONA_MAP[target];
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, thinking, target]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [draft]);

  const submit = (text: string) => {
    const v = text.trim();
    if (!v || thinking) return;
    setDraft("");
    void send(target, v);
  };

  const userCount = messages.filter((m) => m.role === "user").length;
  const starters: L[] = persona ? persona.starters : GROUP_STARTERS;
  const lastPersonaIdx = messages.map((m) => m.role).lastIndexOf("persona");

  return (
    <section className="flex h-full min-h-0 flex-col" aria-label={persona ? pick(persona.name, lang) : pick(GROUP_TITLE, lang)}>
      {/* header */}
      <header className="flex items-center gap-3 border-b border-gold/25 px-4 py-3 min-[600px]:px-6">
        {persona ? <Avatar persona={persona} lang={lang} size={42} /> : <span className="shrink-0"><AvatarStack personas={PERSONAS} lang={lang} size={24} /></span>}
        <div className="min-w-0 flex-1">
          <h2 className="flex min-w-0 items-baseline gap-x-2 font-display text-[19px] leading-tight text-ink">
            <span className="truncate">{persona ? pick(persona.name, lang) : pick(GROUP_TITLE, lang)}</span>
            {persona?.id === "artisan" ? (
              <span className="rounded-[2px] bg-silk/10 px-1.5 py-0.5 font-sans text-[10.5px] tracking-[0.12em] text-silk">
                {t("fictionalTag", lang)}
              </span>
            ) : null}
          </h2>
          <p className="truncate text-[12px] text-muted">
            {persona ? `${pick(persona.era, lang)} · ${pick(persona.origin, lang)}` : t("groupSub", lang)}
          </p>
        </div>
        <SourceBadge lang={lang} source={source} />
        <button
          type="button"
          onClick={() => resetConversation(target)}
          title={t("clearChat", lang)}
          aria-label={t("clearChat", lang)}
          className="inline-flex items-center gap-1.5 rounded-sm px-2 py-1.5 text-[12px] text-muted transition-colors duration-200 hover:bg-ivory-deep/60 hover:text-silk"
        >
          <RotateCcw className="size-4" strokeWidth={1.5} aria-hidden />
          <span className="hidden min-[1100px]:inline">{t("clearChat", lang)}</span>
        </button>
      </header>

      {source === "scripted" ? (
        <p className="border-b border-gold/20 bg-gold/[0.07] px-4 py-1.5 text-[11.5px] leading-relaxed text-[#7a5a2a] min-[600px]:px-6">
          {t("scriptedNote", lang)}
        </p>
      ) : null}

      {/* messages */}
      <div ref={scrollRef} className="tb-thread min-h-0 flex-1 overflow-y-auto px-4 py-5 min-[600px]:px-6" aria-live="polite">
        {!persona ? (
          <div className="mx-auto mb-6 max-w-lg rounded-sm border border-gold/30 bg-ivory/60 px-5 py-4 text-center">
            <p className="text-[10.5px] uppercase tracking-[0.32em] text-gold">{tx("members", lang)}</p>
            <p className="mt-2 font-display text-[15px] leading-[1.8] text-ink-soft">{pick(GROUP_INTRO, lang)}</p>
          </div>
        ) : null}

        <div className="flex flex-col gap-5">
          {messages.map((m, i) => (
            <div key={m.id} className="flex flex-col gap-2.5">
              <MessageBubble msg={m} lang={lang} />
              {i === lastPersonaIdx && !thinking && m.followUps?.length ? (
                <div className="ml-12 flex flex-wrap gap-2" aria-label={t("followUps", lang)}>
                  {m.followUps.map((f, k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => submit(f)}
                      className="fade-up rounded-full border border-jade/30 bg-paper px-3 py-1 text-[13px] text-jade transition-colors duration-200 hover:bg-jade hover:text-[#f7f2e6]"
                      style={{ animationDelay: `${k * 60}ms` }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          {thinking ? (
            <div className="flex items-center gap-3 pl-12 text-[12.5px] text-muted" role="status">
              <span className="flex gap-1.5" aria-hidden>
                {[0, 1, 2].map((d) => (
                  <span key={d} className="thinking-dot size-1.5 rounded-full bg-gold" style={{ animationDelay: `${d * 0.22}s` }} />
                ))}
              </span>
              <span className="font-display italic">{t("thinking", lang)}</span>
            </div>
          ) : null}
        </div>
      </div>

      {/* composer */}
      <footer className="sticky bottom-0 border-t border-gold/25 bg-paper/95 px-4 pb-3 pt-3 backdrop-blur min-[600px]:px-6">
        {userCount <= 1 && !thinking ? (
          <div className="mb-2.5">
            <p className="mb-1.5 text-[10.5px] uppercase tracking-[0.28em] text-gold">{t("starters", lang)}</p>
            <div className="tb-strip flex gap-2 overflow-x-auto pb-1">
              {starters.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => submit(pick(s, lang))}
                  className="shrink-0 rounded-full border border-gold/40 bg-ivory/70 px-3 py-1 font-display text-[13.5px] text-ink-soft transition-colors duration-200 hover:border-jade hover:text-jade"
                >
                  {pick(s, lang)}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <form
          className="flex items-end gap-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            submit(draft);
          }}
        >
          <label className="sr-only" htmlFor={`composer-${target}`}>
            {t("typeMessage", lang)}
          </label>
          <textarea
            id={`composer-${target}`}
            ref={inputRef}
            rows={1}
            value={draft}
            disabled={thinking}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit(draft);
              }
            }}
            placeholder={t("typeMessage", lang)}
            className="min-h-[44px] flex-1 resize-none rounded-sm border border-input bg-ivory/60 px-3.5 py-2.5 text-[15px] leading-[1.6] text-ink outline-none transition-colors duration-200 placeholder:text-muted focus:border-gold focus:bg-paper disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label={t("send", lang)}
            disabled={thinking || !draft.trim()}
            className="inline-flex h-[44px] items-center gap-1.5 rounded-sm bg-gold px-4 font-display text-[15px] text-[#fffaf0] transition-colors duration-200 hover:bg-[#9a7234] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Send className="size-4" strokeWidth={1.5} aria-hidden />
            <span className="hidden min-[480px]:inline">{t("send", lang)}</span>
          </button>
        </form>
        <p className="mt-1.5 hidden text-[11px] text-muted min-[900px]:block">{tx("enterToSend", lang)}</p>
      </footer>
    </section>
  );
}
