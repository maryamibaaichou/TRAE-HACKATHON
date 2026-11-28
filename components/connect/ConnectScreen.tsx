"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Trash2, Users, BookOpen } from "lucide-react";
import { PERSONAS, PERSONA_MAP, GROUP_INTRO, GROUP_TITLE } from "@/lib/personas";
import type { ChatMessage, ChatTarget } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";

function GroupLines({ text, lang }: { text: string; lang: "zh" | "en" }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        const [name, ...rest] = line.split(" — ");
        const body = rest.join(" — ");
        if (!body) return <p key={i}>{line}</p>;
        const persona = PERSONAS.find(
          (p) => p.name[lang] === name || p.name.en === name,
        );
        return (
          <p key={i} className={i > 0 ? "mt-2" : ""}>
            <span className="font-display text-jade">
              {persona ? pick(persona.name, lang) : name}
            </span>
            <span className="mx-1.5 text-gold">—</span>
            {body}
          </p>
        );
      })}
    </>
  );
}

function Bubble({
  message,
  target,
  onFollowUp,
}: {
  message: ChatMessage;
  target: ChatTarget;
  onFollowUp: (text: string) => void;
}) {
  const { lang } = useApp();
  const isUser = message.role === "user";
  const persona = message.personaId ? PERSONA_MAP[message.personaId] : null;

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-sm rounded-br-none bg-jade px-4 py-2.5 text-[14px] leading-relaxed text-ivory shadow-sm">
          {message.text}
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2.5">
      {persona ? (
        <div className="mt-1 size-8 shrink-0 overflow-hidden rounded-full border border-gold/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={persona.portrait} alt="" className="size-full object-cover" />
        </div>
      ) : (
        <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory-deep">
          <Users className="size-3.5 text-jade" strokeWidth={1.5} />
        </div>
      )}
      <div className="min-w-0 max-w-[88%]">
        <p className="mb-1 text-[10px] uppercase tracking-[0.22em] text-gold">
          {persona
            ? pick(persona.name, lang)
            : pick(GROUP_TITLE, lang)}
          {message.source === "scripted" ? ` · ${t("scripted", lang)}` : ""}
        </p>
        <div className="rounded-sm rounded-tl-none border border-gold/25 bg-paper px-4 py-3 text-[14px] leading-relaxed text-ink shadow-sm">
          {target === "group" ? (
            <GroupLines text={message.text} lang={lang} />
          ) : (
            message.text
          )}
        </div>
        {message.translation ? (
          <p className="mt-1.5 border-l border-gold/40 pl-2 text-[11px] italic leading-relaxed text-muted">
            {message.translation}
          </p>
        ) : null}
        {message.contextCard ? (
          <div className="mt-2 border border-gold/30 bg-ivory-deep/40 px-3 py-2.5">
            <p className="flex items-center gap-1 text-[9px] uppercase tracking-[0.24em] text-gold">
              <BookOpen className="size-3" strokeWidth={1.5} />
              {t("contextCard", lang)}
              {message.contextCard.year ? ` · ${message.contextCard.year}` : ""}
            </p>
            <p className="mt-1 font-display text-[13px]">{message.contextCard.title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
              {message.contextCard.body}
            </p>
            {message.contextCard.sourceNote ? (
              <p className="mt-1.5 text-[10px] italic text-muted">
                {message.contextCard.sourceNote}
              </p>
            ) : null}
          </div>
        ) : null}
        {message.followUps?.length ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.followUps.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onFollowUp(q)}
                className="rounded-full border border-gold/35 bg-paper px-2.5 py-1 text-[11px] text-ink-soft transition-colors hover:border-gold hover:text-jade"
              >
                {q}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ConnectScreen() {
  const {
    lang,
    activeTarget,
    openConversation,
    messagesFor,
    send,
    isThinking,
    memory,
    clearMemory,
    resetConversation,
    source,
  } = useApp();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const messages = messagesFor(activeTarget);
  const persona = activeTarget !== "group" ? PERSONA_MAP[activeTarget] : null;
  const thinking = isThinking(activeTarget);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, thinking, activeTarget]);

  const starters = useMemo(() => {
    if (persona) return persona.starters;
    return [];
  }, [persona]);

  const submit = () => {
    const text = draft.trim();
    if (!text || thinking) return;
    void send(activeTarget, text);
    setDraft("");
  };

  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{t("navConnect", lang)}</p>
          <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            {t("connectTitle", lang)}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ink-soft">{t("connectSub", lang)}</p>
        </div>
        <span
          className={`hidden shrink-0 border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] sm:inline-block ${
            source === "live"
              ? "border-jade/40 text-jade"
              : "border-gold/40 text-gold"
          }`}
        >
          {source === "live" ? t("live", lang) : t("scripted", lang)}
        </span>
      </div>

      <div className="mt-7 grid gap-4 lg:grid-cols-[250px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)_250px]">
        {/* conversation rail */}
        <aside className="paper-panel h-fit rounded-sm p-2">
          <button
            type="button"
            onClick={() => openConversation("group")}
            className={`flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2.5 text-left transition-colors ${
              activeTarget === "group" ? "bg-ivory-deep" : "hover:bg-ivory-deep/60"
            }`}
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-jade text-ivory">
              <Users className="size-4" strokeWidth={1.5} />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm">{pick(GROUP_TITLE, lang)}</p>
              <p className="truncate text-[10px] text-muted">{t("groupSub", lang)}</p>
            </div>
          </button>
          <div className="gold-rule my-1.5" />
          {PERSONAS.map((p) => {
            const last = messagesFor(p.id).filter((m) => m.role === "persona").at(-1);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => openConversation(p.id)}
                className={`flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 text-left transition-colors ${
                  activeTarget === p.id ? "bg-ivory-deep" : "hover:bg-ivory-deep/60"
                }`}
              >
                <div className="size-9 shrink-0 overflow-hidden rounded-full border border-gold/35">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.portrait} alt="" className="size-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-sm">{pick(p.name, lang)}</p>
                  <p className="truncate text-[10px] text-muted">
                    {last ? last.text.replace(/\n/g, " ").slice(0, 20) : pick(p.title, lang)}
                  </p>
                </div>
                {isThinking(p.id) ? (
                  <span className="size-1.5 shrink-0 rounded-full bg-gold" />
                ) : null}
              </button>
            );
          })}
        </aside>

        {/* thread */}
        <section className="paper-panel flex h-[calc(100vh-260px)] min-h-[460px] flex-col rounded-sm">
          <header className="flex items-center gap-3 border-b border-gold/20 px-5 py-3">
            {persona ? (
              <div className="size-9 overflow-hidden rounded-full border border-gold/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={persona.portrait} alt="" className="size-full object-cover" />
              </div>
            ) : (
              <div className="flex size-9 items-center justify-center rounded-full bg-jade text-ivory">
                <Users className="size-4" strokeWidth={1.5} />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-base">
                {persona ? pick(persona.name, lang) : pick(GROUP_TITLE, lang)}
              </p>
              <p className="truncate text-[10px] text-muted">
                {persona
                  ? `${pick(persona.title, lang)} · ${pick(persona.era, lang)}`
                  : pick(GROUP_INTRO, lang)}
              </p>
            </div>
            {persona?.id === "artisan" ? (
              <span className="hidden border border-silk/40 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] text-silk sm:inline">
                {t("fictionalTag", lang)}
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => resetConversation(activeTarget)}
              title={t("clearChat", lang)}
              className="rounded-sm p-1.5 text-muted transition-colors hover:text-silk"
            >
              <RotateCcw className="size-3.5" strokeWidth={1.5} />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
            {activeTarget === "group" ? (
              <p className="border border-gold/25 bg-ivory-deep/40 px-3 py-2 text-[11px] leading-relaxed text-ink-soft">
                {pick(GROUP_INTRO, lang)}
              </p>
            ) : null}
            {messages.map((message) => (
              <Bubble
                key={message.id}
                message={message}
                target={activeTarget}
                onFollowUp={(text) => void send(activeTarget, text)}
              />
            ))}
            {thinking ? (
              <div className="flex items-center gap-2 pl-11 text-[11px] text-muted">
                <span className="thinking-dot size-1.5 rounded-full bg-gold" />
                <span
                  className="thinking-dot size-1.5 rounded-full bg-gold"
                  style={{ animationDelay: "160ms" }}
                />
                <span
                  className="thinking-dot size-1.5 rounded-full bg-gold"
                  style={{ animationDelay: "320ms" }}
                />
                <span className="ml-1">{t("thinking", lang)}</span>
              </div>
            ) : null}
            <div ref={bottomRef} />
          </div>

          {starters.length && messages.filter((m) => m.role === "user").length === 0 ? (
            <div className="flex flex-wrap gap-1.5 border-t border-gold/15 px-4 py-2">
              {starters.slice(0, 3).map((starter) => (
                <button
                  key={starter.en}
                  type="button"
                  onClick={() => void send(activeTarget, pick(starter, lang))}
                  className="rounded-full border border-gold/30 px-2.5 py-1 text-[11px] text-ink-soft hover:border-gold hover:text-jade"
                >
                  {pick(starter, lang)}
                </button>
              ))}
            </div>
          ) : null}

          <footer className="border-t border-gold/20 p-3">
            <div className="flex items-end gap-2 border border-gold/30 bg-paper px-3 py-2 focus-within:border-gold">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
                rows={1}
                maxLength={600}
                placeholder={t("typeMessage", lang)}
                className="max-h-28 min-h-[24px] flex-1 resize-none bg-transparent text-[14px] leading-relaxed text-ink outline-none placeholder:text-muted/70"
              />
              <button
                type="button"
                onClick={submit}
                disabled={thinking || !draft.trim()}
                className="mb-0.5 rounded-sm bg-jade p-2 text-ivory transition-opacity disabled:opacity-35"
                aria-label={t("send", lang)}
              >
                <ArrowUp className="size-4" strokeWidth={1.8} />
              </button>
            </div>
            <p className="mt-2 px-1 text-[10px] leading-relaxed text-muted">
              {source === "live" ? t("liveNote", lang) : t("scriptedNote", lang)}
            </p>
          </footer>
        </section>

        {/* memory */}
        <aside className="hidden xl:block">
          <div className="paper-panel rounded-sm p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                {t("memory", lang)}
              </p>
              {memory.length ? (
                <button
                  type="button"
                  onClick={clearMemory}
                  className="flex items-center gap-1 text-[10px] text-muted hover:text-silk"
                >
                  <Trash2 className="size-3" strokeWidth={1.5} />
                  {t("memoryClear", lang)}
                </button>
              ) : null}
            </div>
            {memory.length ? (
              <ul className="mt-3 space-y-2.5">
                {memory.map((note) => (
                  <li key={note.id} className="border-l border-gold/40 pl-2.5">
                    <p className="text-[9px] uppercase tracking-[0.18em] text-muted">
                      {pick(note.label, lang)}
                    </p>
                    <p className="text-[13px] text-ink">{note.value}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                {t("memoryEmpty", lang)}
              </p>
            )}
            <p className="mt-4 border-t border-gold/15 pt-3 text-[10px] leading-relaxed text-muted">
              {t("memoryHint", lang)}
            </p>
          </div>

          <div className="mt-4 border border-gold/25 p-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
              {t("aboutTitle", lang)}
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
              {t("disclaimerLong", lang)}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
