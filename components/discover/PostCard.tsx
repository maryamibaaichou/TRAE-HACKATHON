"use client";

import { useState } from "react";
import { ArrowRight, Heart, MessageCircle } from "lucide-react";
import type { Lang, PersonaPost } from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { FactCard } from "@/components/discover/FactCard";
import { Avatar } from "@/components/discover/Portrait";
import { compactCount, tx } from "@/components/shell/copy";

export function PostCard({
  post,
  lang,
  index = 0,
  onOpenProfile,
  onOpenChat,
}: {
  post: PersonaPost;
  lang: Lang;
  index?: number;
  onOpenProfile: () => void;
  onOpenChat: () => void;
}) {
  const persona = PERSONA_MAP[post.personaId];
  const [liked, setLiked] = useState(false);
  const likes = post.likes + (liked ? 1 : 0);

  return (
    <article
      className="tb-post paper-panel fade-up rounded-sm px-5 pb-5 pt-5 min-[600px]:px-7 min-[600px]:pt-6"
      style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
    >
      <header className="flex items-center gap-3">
        <button type="button" onClick={onOpenProfile} className="rounded-full" aria-label={tx("viewProfile", lang)}>
          <Avatar persona={persona} lang={lang} size={44} />
        </button>
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpenProfile}
            className="font-display text-[17px] leading-tight text-ink transition-colors duration-200 hover:text-jade"
          >
            {pick(persona.name, lang)}
          </button>
          <p className="mt-0.5 truncate text-[12px] text-muted">
            {pick(persona.era, lang)}
            {persona.id === "artisan" ? <span className="ml-2 text-silk">· {t("fictionalTag", lang)}</span> : null}
          </p>
        </div>
        <span className="shrink-0 text-[12px] tracking-[0.06em] text-muted">{pick(post.time, lang)}</span>
      </header>

      <p className="mt-4 whitespace-pre-line font-display text-[17px] leading-[1.8] text-ink min-[600px]:text-[17.5px]">
        {pick(post.body, lang)}
      </p>

      {post.scene ? (
        <p className="mt-4 flex items-center gap-2 text-[11.5px] uppercase tracking-[0.22em] text-gold">
          <span className="h-px w-6 bg-gold/60" aria-hidden />
          {pick(post.scene, lang)}
        </p>
      ) : null}

      <FactCard fact={post.fact} lang={lang} className="mt-3" />

      <div className="mt-4 flex items-center gap-5 border-t border-gold/20 pt-3 text-[13px] text-muted">
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}
          aria-label={liked ? tx("liked", lang) : tx("like", lang)}
          className={`inline-flex items-center gap-1.5 transition-colors duration-200 ${liked ? "text-silk" : "hover:text-silk"}`}
        >
          <Heart
            className={`size-4 transition-transform duration-200 ${liked ? "scale-110 fill-current" : ""}`}
            strokeWidth={1.5}
            aria-hidden
          />
          <span className="tabular-nums">{compactCount(likes)}</span>
          <span className="hidden min-[480px]:inline">{t("likes", lang)}</span>
        </button>
        <span className="inline-flex items-center gap-1.5">
          <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden />
          <span className="tabular-nums">{post.comments.length}</span>
          <span className="hidden min-[480px]:inline">{t("comments", lang)}</span>
        </span>
        <button
          type="button"
          onClick={onOpenChat}
          className="ml-auto inline-flex items-center gap-1.5 rounded-sm px-2 py-1 font-display text-[14px] text-jade transition-colors duration-200 hover:bg-jade hover:text-[#f7f2e6]"
        >
          {t("openChat", lang)}
          <ArrowRight className="size-3.5" strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      {post.comments.length ? (
        <ul className="mt-3 space-y-2 rounded-sm bg-ivory/70 p-3">
          {post.comments.slice(0, 2).map((c, i) => {
            const author = PERSONA_MAP[c.authorId];
            return (
              <li key={i} className="flex gap-2.5 text-[13.5px] leading-[1.65]">
                <Avatar persona={author} lang={lang} size={24} className="mt-0.5" />
                <p className="min-w-0 text-ink-soft">
                  <span className="font-display text-jade">{pick(author.name, lang)}</span>
                  <span className="mx-1.5 text-gold">·</span>
                  {pick(c.body, lang)}
                </p>
              </li>
            );
          })}
        </ul>
      ) : null}
    </article>
  );
}
