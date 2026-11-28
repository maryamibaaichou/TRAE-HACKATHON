"use client";

import { useState } from "react";
import { Heart, MapPin, MessageCircle } from "lucide-react";
import type { Lang, PersonaPost } from "@/lib/types";
import { PERSONA_MAP } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { FactCard } from "@/components/discover/FactCard";
import { Avatar } from "@/components/discover/Portrait";
import { compactCount, tx } from "@/components/shell/copy";

/** One Moments post: avatar, blue name, text, location, fact card, actions, likes/comments box. */
export function PostCard({
  post,
  lang,
  onOpenProfile,
  onOpenChat,
}: {
  post: PersonaPost;
  lang: Lang;
  onOpenProfile: () => void;
  onOpenChat: () => void;
}) {
  const persona = PERSONA_MAP[post.personaId];
  const [liked, setLiked] = useState(false);
  const likes = post.likes + (liked ? 1 : 0);
  const colon = lang === "zh" ? "：" : ": ";

  return (
    <article className="tb-post flex gap-3 border-b border-[var(--wx-line)] px-4 py-4 last:border-b-0 min-[600px]:px-5">
      <button type="button" onClick={onOpenProfile} className="h-fit rounded-[6px]" aria-label={tx("viewProfile", lang)}>
        <Avatar persona={persona} lang={lang} size={44} />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <button
            type="button"
            onClick={onOpenProfile}
            className="text-[16px] font-semibold leading-snug text-[var(--wx-blue)] hover:underline"
          >
            {pick(persona.name, lang)}
          </button>
          {persona.id === "artisan" ? (
            <span className="rounded-[3px] bg-[#fdf1e0] px-1.5 py-px text-[11px] text-[var(--wx-amber)]">{t("fictionalTag", lang)}</span>
          ) : null}
        </div>

        <p className="mt-1 whitespace-pre-line text-[16px] leading-[1.65]">{pick(post.body, lang)}</p>

        {post.scene ? (
          <p className="mt-1.5 flex items-center gap-1 text-[13px] text-[var(--wx-blue)]">
            <MapPin className="size-3.5" strokeWidth={1.8} aria-hidden />
            {pick(post.scene, lang)}
          </p>
        ) : null}

        <FactCard fact={post.fact} lang={lang} className="mt-2.5" />

        <div className="mt-2.5 flex items-center gap-4 text-[13px] text-[var(--wx-faint)]">
          <span>{pick(post.time, lang)}</span>
          <span className="truncate">{pick(persona.era, lang)}</span>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              aria-pressed={liked}
              aria-label={liked ? tx("liked", lang) : tx("like", lang)}
              className={`flex items-center gap-1 rounded-[4px] px-2 py-1 transition-colors duration-150 hover:bg-[var(--wx-soft)] ${
                liked ? "text-[var(--wx-red)]" : "text-[var(--wx-blue)]"
              }`}
            >
              <Heart className={`size-4 ${liked ? "fill-current" : ""}`} strokeWidth={1.8} aria-hidden />
              <span className="hidden min-[480px]:inline">{liked ? tx("liked", lang) : tx("like", lang)}</span>
            </button>
            <button
              type="button"
              onClick={onOpenChat}
              className="flex items-center gap-1 rounded-[4px] px-2 py-1 text-[var(--wx-blue)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
            >
              <MessageCircle className="size-4" strokeWidth={1.8} aria-hidden />
              <span>{t("openChat", lang)}</span>
            </button>
          </div>
        </div>

        <div className="wx-reactions mt-2 text-[14px] leading-[1.6]">
          <p className="flex items-center gap-1.5 px-2.5 py-1.5 text-[var(--wx-blue)]">
            <Heart className="size-3.5" strokeWidth={1.8} aria-hidden />
            {liked ? `${t("you", lang)}${lang === "zh" ? "、" : ", "}` : ""}
            <span className="tabular-nums">{compactCount(likes)}</span>
            <span className="text-[var(--wx-sub)]">{t("likes", lang)}</span>
          </p>
          {post.comments.length ? (
            <ul className="border-t border-[var(--wx-line)] px-2.5 py-1.5">
              {post.comments.map((c, i) => (
                <li key={i} className="py-0.5">
                  <span className="font-medium text-[var(--wx-blue)]">{pick(PERSONA_MAP[c.authorId].name, lang)}</span>
                  {colon}
                  {pick(c.body, lang)}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}
