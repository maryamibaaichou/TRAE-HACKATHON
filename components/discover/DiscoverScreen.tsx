"use client";

import { useMemo, useState } from "react";
import { Heart, MessageCircle, ArrowUpRight, X, Sparkles } from "lucide-react";
import { PERSONAS, GROUP_TITLE } from "@/lib/personas";
import type { Persona, PersonaPost } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";

function FactCard({ fact }: { fact: PersonaPost["fact"] }) {
  const { lang } = useApp();
  return (
    <aside className="mt-5 border-l border-gold/60 bg-ivory-deep/35 px-4 py-3">
      <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
        {t("contextCard", lang)}
        {fact.year ? ` · ${fact.year}` : ""}
      </p>
      <h4 className="mt-1.5 font-display text-[15px] leading-snug text-ink">
        {pick(fact.title, lang)}
      </h4>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
        {pick(fact.body, lang)}
      </p>
      {fact.sourceNote ? (
        <p className="mt-2 text-[11px] italic text-muted">{pick(fact.sourceNote, lang)}</p>
      ) : null}
    </aside>
  );
}

function PostCard({ post, onOpen }: { post: PersonaPost; onOpen: (p: Persona) => void }) {
  const { lang } = useApp();
  const persona = PERSONAS.find((p) => p.id === post.personaId)!;
  const [likes, setLikes] = useState(post.likes);
  const [liked, setLiked] = useState(false);

  return (
    <article className="paper-panel rounded-sm p-6 sm:p-7">
      <header className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onOpen(persona)}
          className="relative size-11 shrink-0 overflow-hidden rounded-full border border-gold/40"
          aria-label={pick(persona.name, lang)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={persona.portrait} alt="" className="size-full object-cover" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <button
              type="button"
              onClick={() => onOpen(persona)}
              className="font-display text-lg text-ink hover:text-jade"
            >
              {pick(persona.name, lang)}
            </button>
            <span className="text-[11px] tracking-wide text-muted">
              {pick(persona.era, lang)}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-muted">{pick(post.time, lang)}</p>
        </div>
        <span className="seal-stamp size-7 shrink-0 rounded-[3px] text-[13px]">
          {persona.seal}
        </span>
      </header>

      {post.scene ? (
        <p className="mt-4 text-[10px] uppercase tracking-[0.26em] text-gold">
          {pick(post.scene, lang)}
        </p>
      ) : null}
      <p className="mt-2 font-display text-[17px] leading-[1.8] text-ink">
        {pick(post.body, lang)}
      </p>

      <FactCard fact={post.fact} />

      <footer className="mt-5 flex items-center gap-5 text-xs text-muted">
        <button
          type="button"
          onClick={() => {
            setLiked((v) => !v);
            setLikes((n) => n + (liked ? -1 : 1));
          }}
          className={`flex items-center gap-1.5 transition-colors ${
            liked ? "text-silk" : "hover:text-silk"
          }`}
        >
          <Heart className={`size-3.5 ${liked ? "fill-current" : ""}`} strokeWidth={1.6} />
          {likes.toLocaleString()} {t("likes", lang)}
        </button>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="size-3.5" strokeWidth={1.6} />
          {post.comments.length} {t("comments", lang)}
        </span>
        <button
          type="button"
          onClick={() => onOpen(persona)}
          className="ml-auto flex items-center gap-1 text-jade transition-opacity hover:opacity-70"
        >
          {t("openChat", lang)}
          <ArrowUpRight className="size-3.5" strokeWidth={1.6} />
        </button>
      </footer>

      {post.comments.length ? (
        <div className="mt-4 space-y-2 border-t border-gold/15 pt-4">
          {post.comments.map((comment, i) => {
            const author = PERSONAS.find((p) => p.id === comment.authorId)!;
            return (
              <p
                key={`${post.id}-c-${i}`}
                className="text-[13px] leading-relaxed text-ink-soft"
              >
                <span className="font-display text-jade">{pick(author.name, lang)}</span>
                <span className="mx-1.5 text-gold">·</span>
                {pick(comment.body, lang)}
              </p>
            );
          })}
        </div>
      ) : null}
    </article>
  );
}

function PersonaSheet({ persona, onClose }: { persona: Persona; onClose: () => void }) {
  const { lang, openConversation, send, setScreen } = useApp();
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-lg border border-gold/30 bg-paper p-0 shadow-2xl sm:rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <div className="h-40 overflow-hidden bg-ivory-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={persona.portrait}
              alt={pick(persona.name, lang)}
              className="size-full object-cover object-top opacity-90"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-full bg-paper/90 p-1.5 text-ink-soft hover:text-silk"
            aria-label="close"
          >
            <X className="size-4" />
          </button>
          <div className="px-6 pb-6">
            <div className="-mt-10 flex items-end gap-4">
              <div className="size-20 overflow-hidden rounded-full border-4 border-paper shadow">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={persona.portrait} alt="" className="size-full object-cover" />
              </div>
              <div className="pb-1">
                <h3 className="font-display text-2xl text-ink">{pick(persona.name, lang)}</h3>
                <p className="text-xs text-muted">
                  {pick(persona.title, lang)} · {pick(persona.origin, lang)}
                </p>
              </div>
            </div>

            {persona.id === "artisan" ? (
              <p className="mt-3 inline-block border border-silk/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-silk">
                {t("fictionalTag", lang)}
              </p>
            ) : null}

            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {pick(persona.bio, lang)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {persona.traits.map((trait) => (
                <span
                  key={trait.en}
                  className="border border-gold/30 px-2 py-1 text-[11px] text-ink-soft"
                >
                  {pick(trait, lang)}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-gold/20 pt-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                {t("starters", lang)}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {persona.starters.map((starter) => (
                  <button
                    key={starter.en}
                    type="button"
                    onClick={() => {
                      openConversation(persona.id);
                      void send(persona.id, pick(starter, lang));
                      onClose();
                    }}
                    className="rounded-full border border-gold/40 px-3 py-1.5 text-xs text-ink-soft transition-colors hover:border-gold hover:bg-ivory-deep/50"
                  >
                    {pick(starter, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  openConversation(persona.id);
                  onClose();
                }}
                className="flex-1 bg-jade px-4 py-2.5 text-sm text-ivory transition-opacity hover:opacity-90"
              >
                {t("openChat", lang)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setScreen("create");
                  onClose();
                }}
                className="flex-1 border border-ink/25 px-4 py-2.5 text-sm text-ink transition-colors hover:border-jade hover:text-jade"
              >
                {t("openStudio", lang)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DiscoverScreen() {
  const { lang, openConversation, setScreen } = useApp();
  const [selected, setSelected] = useState<Persona | null>(null);

  const feed = useMemo(() => {
    const all = PERSONAS.flatMap((p) => p.posts);
    // Interleave personas so the feed reads like a shared network, not six blogs.
    const buckets = PERSONAS.map((p) => all.filter((post) => post.personaId === p.id));
    const out: PersonaPost[] = [];
    for (let i = 0; i < 3; i++) {
      for (const bucket of buckets) if (bucket[i]) out.push(bucket[i]);
    }
    return out;
  }, []);

  const todayFact = PERSONAS[5].facts[2];

  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">
            {t("todayInHistory", lang)}
          </p>
          <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
            {t("discoverTitle", lang)}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            {t("discoverSub", lang)}
          </p>
        </div>
        <div className="hidden shrink-0 items-center gap-2 border border-gold/35 px-3 py-2 sm:flex">
          <Sparkles className="size-3.5 text-gold" strokeWidth={1.5} />
          <span className="text-[11px] tracking-wide text-ink-soft">{t("track", lang)}</span>
        </div>
      </div>

      {/* persona plates */}
      <div className="mt-8 -mx-1 flex gap-3 overflow-x-auto px-1 pb-3">
        {PERSONAS.map((persona) => (
          <button
            key={persona.id}
            type="button"
            onClick={() => setSelected(persona)}
            className="group w-[132px] shrink-0 text-left"
          >
            <div className="relative overflow-hidden rounded-sm border border-gold/30 bg-ivory-deep">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={persona.portrait}
                alt={pick(persona.name, lang)}
                className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="seal-stamp absolute right-1.5 top-1.5 size-6 rounded-[2px] text-[11px]">
                {persona.seal}
              </span>
            </div>
            <p className="mt-2 truncate font-display text-sm text-ink">
              {pick(persona.name, lang)}
            </p>
            <p className="truncate text-[10px] text-muted">{pick(persona.era, lang)}</p>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-5">
          {feed.map((post) => (
            <PostCard key={post.id} post={post} onOpen={setSelected} />
          ))}
          <p className="py-6 text-center text-xs italic text-muted">
            {t("feedEnd", lang)}
          </p>
        </div>

        <aside className="hidden space-y-5 xl:block">
          <div className="paper-panel rounded-sm p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              {t("groupRoom", lang)}
            </p>
            <h3 className="mt-2 font-display text-xl">{pick(GROUP_TITLE, lang)}</h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              {lang === "zh"
                ? "把六个人请到一张长桌上。误会、争辩，以及一张张史实卡片。"
                : "Seat all six at one long table. Misunderstandings, arguments, and a fact card at the end."}
            </p>
            <div className="mt-4 flex -space-x-2">
              {PERSONAS.map((p) => (
                <div
                  key={p.id}
                  className="size-8 overflow-hidden rounded-full border-2 border-paper"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.portrait} alt="" className="size-full object-cover" />
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openConversation("group")}
              className="mt-4 w-full bg-jade px-3 py-2 text-xs text-ivory transition-opacity hover:opacity-90"
            >
              {t("openChat", lang)}
            </button>
          </div>

          <div className="border border-gold/30 p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              {t("contextCard", lang)}
            </p>
            <h4 className="mt-2 font-display text-base">{pick(todayFact.title, lang)}</h4>
            <p className="mt-2 text-xs leading-relaxed text-ink-soft">
              {pick(todayFact.body, lang)}
            </p>
            <p className="mt-2 text-[10px] italic text-muted">
              {pick(todayFact.sourceNote!, lang)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setScreen("create")}
            className="w-full border border-ink/20 p-5 text-left transition-colors hover:border-jade"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              {t("navCreate", lang)}
            </p>
            <p className="mt-2 font-display text-lg">{t("weavingTrack", lang)}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              {lang === "zh"
                ? "把一句心意织成纹样，读一张打孔卡片。"
                : "Weave one intention, then read a punched card."}
            </p>
          </button>

          <p className="px-1 text-[10px] leading-relaxed text-muted">
            {t("disclaimerShort", lang)}
          </p>
        </aside>
      </div>

      {selected ? <PersonaSheet persona={selected} onClose={() => setSelected(null)} /> : null}
    </div>
  );
}
