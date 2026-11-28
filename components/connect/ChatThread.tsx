"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import type { ChatTarget, L, Lang } from "@/lib/types";
import { PERSONAS, PERSONA_MAP, GROUP_INTRO } from "@/lib/personas";
import { useApp, GROUP_TITLE } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { MessageBubble, splitGroupReply } from "@/components/connect/MessageBubble";
import { Avatar } from "@/components/discover/Portrait";
import { GROUP_STARTERS, tx } from "@/components/shell/copy";

function SourceBadge({ lang, source }: { lang: Lang; source?: "live" | "scripted" }) {
  if (!source) return null;
  const live = source === "live";
  return (
    <span
      title={t(live ? "liveNote" : "scriptedNote", lang)}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11.5px] ${
        live ? "bg-[#e8f8ef] text-[var(--wx-green)]" : "bg-[#fdf1e0] text-[var(--wx-amber)]"
      }`}
    >
      <span className={`size-1.5 rounded-full ${live ? "bg-[var(--wx-green)]" : "bg-[var(--wx-amber)]"}`} aria-hidden />
      {t(live ? "live" : "scripted", lang)}
    </span>
  );
}

/** WeChat chat window: centred title bar, grey thread, green send. */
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
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [draft]);

  const submit = (text: string) => {
    const v = text.trim();
    if (!v || thinking) return;
    setDraft("");
    void send(target, v);
  };

  /** Insert "@Name " once at the start of the draft and focus the input. */
  const mention = (name: string) => {
    const tag = `@${name}`;
    setDraft((d) => (d.includes(tag) ? d : `${tag} ${d}`));
    inputRef.current?.focus();
  };

  const userCount = messages.filter((m) => m.role === "user").length;
  const starters: L[] = persona ? persona.starters : GROUP_STARTERS;
  const lastPersonaIdx = messages.map((m) => m.role).lastIndexOf("persona");
  const title = persona ? pick(persona.name, lang) : `${pick(GROUP_TITLE, lang)} (${PERSONAS.length + 1})`;

  return (
    <section className="flex h-full min-h-0 flex-col bg-[var(--wx-bg)]" aria-label={title}>
      {/* title bar */}
      <header className="relative flex h-14 shrink-0 items-center justify-center border-b border-[var(--wx-line)] bg-[var(--wx-bg)] pl-32 pr-12 min-[600px]:px-24">
        <div className="min-w-0 text-center">
          <h2 className="truncate text-[17px] font-semibold leading-tight">{title}</h2>
          <p className="truncate text-[11.5px] text-[var(--wx-sub)]">
            {thinking ? tx("typing", lang) : persona ? pick(persona.era, lang) : t("groupSub", lang)}
          </p>
        </div>
        <div className="absolute left-3 top-1/2 -translate-y-1/2">
          <SourceBadge lang={lang} source={source} />
        </div>
        <button
          type="button"
          onClick={() => resetConversation(target)}
          title={t("clearChat", lang)}
          aria-label={t("clearChat", lang)}
          className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-md text-[var(--wx-text)] transition-colors duration-150 hover:bg-black/5"
        >
          <RotateCcw className="size-[18px]" strokeWidth={1.8} aria-hidden />
        </button>
      </header>

      {source === "scripted" ? (
        <p className="shrink-0 bg-[#fdf6ec] px-4 py-1.5 text-center text-[12px] text-[#b07a2a]">{t("scriptedNote", lang)}</p>
      ) : null}

      {/* messages */}
      <div ref={scrollRef} className="wx-thread min-h-0 flex-1 overflow-y-auto px-3 py-4 min-[600px]:px-5" aria-live="polite">
        {!persona ? (
          <p className="mx-auto mb-4 max-w-md rounded-md bg-black/[0.06] px-3 py-2 text-center text-[12.5px] leading-relaxed text-[var(--wx-sub)]">
            {pick(GROUP_INTRO, lang)}
          </p>
        ) : persona.id === "artisan" ? (
          <p className="mx-auto mb-4 w-fit rounded-md bg-black/[0.06] px-3 py-1.5 text-center text-[12.5px] text-[var(--wx-sub)]">
            {t("personaFictionalNote", lang)}
          </p>
        ) : null}

        <div className="flex flex-col gap-4">
          {messages.map((m, i) => (
            <div key={m.id} className="flex flex-col gap-2">
              <MessageBubble msg={m} lang={lang} showName={!persona} />
              {i === lastPersonaIdx && !thinking && m.followUps?.length ? (
                <div className="ml-[50px] flex flex-wrap gap-2" aria-label={t("followUps", lang)}>
                  {m.followUps.map((f, k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => submit(f)}
                      className="wx-msg rounded-full border border-[#d6d6d6] bg-white px-3 py-1.5 text-[14px] text-[var(--wx-blue)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
                      style={{ animationDelay: `${(persona ? 0 : splitGroupReply(m.text).length * 650) + k * 50}ms` }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          {thinking ? (
            <div className="flex items-center gap-2.5" role="status">
              <span className="size-10 shrink-0" aria-hidden />
              <span className="wx-bubble in flex items-center gap-1.5 py-3.5" aria-label={t("thinking", lang)}>
                {[0, 1, 2].map((d) => (
                  <span key={d} className="thinking-dot size-1.5 rounded-full bg-[#b2b2b2]" style={{ animationDelay: `${d * 0.2}s` }} />
                ))}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {/* composer */}
      <footer className="shrink-0 border-t border-[var(--wx-line)] bg-[var(--wx-soft)] px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5">
        {userCount <= 1 && !thinking ? (
          <div className="tb-strip mb-2 flex gap-2 overflow-x-auto" aria-label={t("starters", lang)}>
            {starters.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => submit(pick(s, lang))}
                className="shrink-0 rounded-full border border-[#d6d6d6] bg-white px-3 py-1.5 text-[13.5px] text-[var(--wx-text)] transition-colors duration-150 hover:border-[var(--wx-green)] hover:text-[var(--wx-green)]"
              >
                {pick(s, lang)}
              </button>
            ))}
          </div>
        ) : null}
        {!persona ? (
          <div className="tb-strip mb-2 flex items-center gap-1.5 overflow-x-auto" aria-label={tx("mention", lang)}>
            <span className="shrink-0 text-[13px] font-medium text-[var(--wx-sub)]">@</span>
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => mention(pick(p.name, lang))}
                className="flex shrink-0 items-center gap-1.5 rounded-full bg-white py-0.5 pl-0.5 pr-2.5 text-[13px] transition-colors duration-150 hover:text-[var(--wx-blue)]"
              >
                <Avatar persona={p} lang={lang} size={22} round />
                {pick(p.name, lang)}
              </button>
            ))}
          </div>
        ) : null}
        <form
          className="flex items-end gap-2"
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
            className="min-h-[40px] flex-1 resize-none rounded-md border-0 bg-white px-3 py-2 text-[16px] leading-[1.5] outline-none placeholder:text-[var(--wx-faint)] focus:ring-0 disabled:opacity-60"
          />
          <button
            type="submit"
            aria-label={t("send", lang)}
            disabled={thinking || !draft.trim()}
            className="h-10 shrink-0 rounded-md bg-[var(--wx-green)] px-4 text-[15px] font-medium text-white transition-opacity duration-150 hover:opacity-90 disabled:bg-[#e1e1e1] disabled:text-[var(--wx-faint)]"
          >
            {t("send", lang)}
          </button>
        </form>
      </footer>
    </section>
  );
}
