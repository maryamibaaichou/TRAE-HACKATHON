/* eslint-disable @next/next/no-img-element -- static images from /public */
"use client";

import { useRef, useState } from "react";
import { Heart, MapPin, MessageCircle, MessageSquareText, Send } from "lucide-react";
import type { Lang } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { FactCard } from "@/components/discover/FactCard";
import { PhotoGrid } from "@/components/discover/PhotoGrid";
import { authorOf, type FeedPost } from "@/components/discover/feed";
import type { UserComment } from "@/components/discover/useComments";
import { compactCount, tx } from "@/components/shell/copy";

function AuthorAvatar({ id, lang, size }: { id: FeedPost["authorId"]; lang: Lang; size: number }) {
  const a = authorOf(id);
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-[var(--wx-bg)]" style={{ width: size, height: size }}>
      <span className="absolute font-semibold text-[var(--wx-sub)]" style={{ fontSize: size * 0.42 }} aria-hidden>
        {a.seal}
      </span>
      <img src={a.portrait} alt={pick(a.name, lang)} className="relative size-full object-cover object-[50%_20%]" loading="lazy" />
    </span>
  );
}

/** One Moments post: avatar, blue name, text, photo, location, fact card, actions, likes/comments box. */
export function PostCard({
  post,
  lang,
  myName,
  userComments,
  onComment,
  onOpenProfile,
  onOpenChat,
}: {
  post: FeedPost;
  lang: Lang;
  myName: string;
  userComments: UserComment[];
  onComment: (text: string) => void;
  onOpenProfile?: () => void;
  onOpenChat?: () => void;
}) {
  const author = authorOf(post.authorId);
  const [liked, setLiked] = useState(false);
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const likes = post.likes + (liked ? 1 : 0);
  const colon = lang === "zh" ? "：" : ": ";
  const name = (id: FeedPost["authorId"]) => pick(authorOf(id).name, lang);

  const submit = () => {
    const v = draft.trim();
    if (!v) return;
    onComment(v);
    setDraft("");
    setComposing(false);
  };

  const openComposer = () => {
    setComposing(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  return (
    <article className="tb-post flex gap-3 border-b border-[var(--wx-line)] px-4 py-4 last:border-b-0 min-[600px]:px-5">
      <button
        type="button"
        onClick={onOpenProfile}
        disabled={!onOpenProfile}
        className="h-fit rounded-[6px] disabled:cursor-default"
        aria-label={tx("viewProfile", lang)}
      >
        <AuthorAvatar id={post.authorId} lang={lang} size={44} />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <button
            type="button"
            onClick={onOpenProfile}
            disabled={!onOpenProfile}
            className="text-[16px] font-semibold leading-snug text-[var(--wx-blue)] enabled:hover:underline disabled:cursor-default"
          >
            {pick(author.name, lang)}
          </button>
          {post.authorId === "artisan" || post.fun ? (
            <span className="rounded-[3px] bg-[#fdf1e0] px-1.5 py-px text-[11px] text-[var(--wx-amber)]">{t("fictionalTag", lang)}</span>
          ) : null}
          {!author.persona ? <span className="text-[12px] text-[var(--wx-faint)]">{pick(author.era, lang)}</span> : null}
        </div>

        <p className="mt-1 whitespace-pre-line text-[16px] leading-[1.65]">{pick(post.body, lang)}</p>

        {post.image ? (
          <img
            src={post.image}
            alt=""
            className="mt-2 aspect-square w-full max-w-[260px] rounded-[4px] object-cover"
            loading="lazy"
          />
        ) : null}

        {post.images?.length ? <PhotoGrid images={post.images} lang={lang} /> : null}

        {post.scene ? (
          <p className="mt-1.5 flex items-center gap-1 text-[13px] text-[var(--wx-blue)]">
            <MapPin className="size-3.5" strokeWidth={1.8} aria-hidden />
            {pick(post.scene, lang)}
          </p>
        ) : null}

        {post.fact ? <FactCard fact={post.fact} lang={lang} className="mt-2.5" /> : null}

        <div className="mt-2.5 flex items-center gap-3 text-[13px] text-[var(--wx-faint)]">
          <span className="truncate">{pick(post.time, lang)}</span>
          <div className="ml-auto flex shrink-0 items-center gap-0.5">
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
              onClick={openComposer}
              className="flex items-center gap-1 rounded-[4px] px-2 py-1 text-[var(--wx-blue)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
            >
              <MessageSquareText className="size-4" strokeWidth={1.8} aria-hidden />
              <span>{tx("comment", lang)}</span>
            </button>
            {onOpenChat ? (
              <button
                type="button"
                onClick={onOpenChat}
                className="flex items-center gap-1 rounded-[4px] px-2 py-1 text-[var(--wx-blue)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
              >
                <MessageCircle className="size-4" strokeWidth={1.8} aria-hidden />
                <span className="hidden min-[480px]:inline">{t("openChat", lang)}</span>
              </button>
            ) : null}
          </div>
        </div>

        <div className="wx-reactions mt-2 text-[14px] leading-[1.6]">
          <p className="flex items-center gap-1.5 px-2.5 py-1.5 text-[var(--wx-blue)]">
            <Heart className="size-3.5" strokeWidth={1.8} aria-hidden />
            {liked ? `${myName}${lang === "zh" ? "、" : ", "}` : ""}
            <span className="tabular-nums">{compactCount(likes)}</span>
            <span className="text-[var(--wx-sub)]">{t("likes", lang)}</span>
          </p>
          {post.comments.length || userComments.length ? (
            <ul className="border-t border-[var(--wx-line)] px-2.5 py-1.5">
              {post.comments.map((c, i) => (
                <li key={i} className="py-0.5">
                  <span className="font-medium text-[var(--wx-blue)]">{name(c.authorId)}</span>
                  {colon}
                  {pick(c.body, lang)}
                </li>
              ))}
              {userComments.map((c) => (
                <li key={c.id} className="wx-msg">
                  <p className="py-0.5">
                    <span className="font-medium text-[var(--wx-blue)]">{myName}</span>
                    {colon}
                    {c.text}
                  </p>
                  {c.pending ? (
                    <p className="py-0.5 text-[var(--wx-faint)]">
                      {name(post.replier ?? post.authorId)} {tx("typing", lang)}
                    </p>
                  ) : c.reply ? (
                    <p className="wx-msg py-0.5">
                      <span className="font-medium text-[var(--wx-blue)]">{name(c.reply.authorId)}</span>
                      <span className="mx-1 text-[var(--wx-sub)]">{tx("replyTo", lang)}</span>
                      <span className="font-medium text-[var(--wx-blue)]">{myName}</span>
                      {colon}
                      {c.reply.text}
                      {c.reply.source ? <span className="ml-2 text-[11px] text-[var(--wx-sub)]">{t(c.reply.source === "live" ? "live" : "scripted", lang)}</span> : null}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {composing ? (
          <form
            className="wx-msg mt-2 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Escape" && setComposing(false)}
              aria-label={tx("commentPlaceholder", lang)}
              placeholder={tx("commentPlaceholder", lang)}
              maxLength={200}
              className="h-9 min-w-0 flex-1 rounded-md bg-[var(--wx-soft)] px-3 text-[15px] outline-none placeholder:text-[var(--wx-faint)] focus:bg-[#efefef]"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="flex h-9 items-center gap-1 rounded-md bg-[var(--wx-green)] px-3 text-[14px] font-medium text-white disabled:bg-[#e1e1e1] disabled:text-[var(--wx-faint)]"
            >
              <Send className="size-3.5" strokeWidth={2} aria-hidden />
              {t("send", lang)}
            </button>
          </form>
        ) : null}
      </div>
    </article>
  );
}
