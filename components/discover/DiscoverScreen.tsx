"use client";

import { useState } from "react";
import type { PersonaId } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { PersonaPlate } from "@/components/discover/PersonaPlate";
import { PostCard } from "@/components/discover/PostCard";
import { FEED, authorOf } from "@/components/discover/feed";
import { MyAvatar } from "@/components/discover/Portrait";
import { useComments } from "@/components/discover/useComments";
import { PersonaSheet } from "@/components/discover/PersonaSheet";
import { tx } from "@/components/shell/copy";
import { CulturalDiscoveries } from "@/components/discover/CulturalDiscoveries";

/** Moments page: cover header with the user's avatar, the six personas, then the feed. */
export function DiscoverScreen() {
  const { lang, openConversation, send, memory } = useApp();
  // Display name on the cover and in comments (the remembered real name still goes to the AI as memory).
  const myName = tx("nickname", lang);
  const memoryLines = memory.map((m) => `${m.label.en}: ${m.value}`);
  const { comments, add } = useComments(lang, memoryLines);
  const [profile, setProfile] = useState<PersonaId | null>(null);

  return (
    <div className="mx-auto w-full max-w-[680px] overflow-hidden bg-white min-[900px]:rounded-xl min-[900px]:shadow-[0_1px_0_var(--wx-line)]">
      {/* title bar */}
      <div className="flex h-12 items-center justify-center border-b border-[var(--wx-line)]">
        <h1 className="text-[17px] font-semibold">{t("discoverTitle", lang)}</h1>
      </div>

      {/* cover */}
      <div className="relative">
        <div
          className="h-[140px] w-full bg-[#cfd8d3] bg-cover bg-center min-[600px]:h-[170px]"
          style={{
            backgroundImage: "url(/moments/cover.jpg), linear-gradient(180deg, #e8eee9 0%, #c7d3cc 55%, #a9b9b0 100%)",
          }}
          role="img"
          aria-label={t("tagline", lang)}
        />
        <div className="absolute -bottom-6 right-4 flex items-end gap-3">
          <span className="mb-8 max-w-[200px] truncate text-[17px] font-semibold text-white [text-shadow:0_1px_3px_rgba(0,0,0,.55)]">
            {myName}
          </span>
          <MyAvatar size={72} alt={myName} className="rounded-[8px] border-[3px] border-white shadow-sm" />
        </div>
      </div>

      <section className="px-4 pb-2 pt-9 min-[600px]:px-5" aria-labelledby="learning-purpose">
        <h2 id="learning-purpose" className="text-[18px] font-semibold">{t("learningHeading", lang)}</h2>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--wx-sub)]">{t("learningPurpose", lang)}</p>
        <ol className="my-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--wx-blue)]">
          {["learningDiscover", "learningConnect", "learningCreate"].map((key, index) => <li key={key}>{index + 1}. {t(key, lang)}</li>)}
        </ol>
        <button type="button" className="min-h-11 rounded-lg bg-[var(--wx-green)] px-4 text-[14px] font-medium text-white" onClick={() => {
          openConversation("confucius");
          void send("confucius", PERSONA_MAP.confucius.starters[0][lang]);
        }}>{t("startQuestion", lang)}</button>
      </section>

      {/* the six */}
      <section className="border-b-8 border-[var(--wx-soft)] px-2 pb-3 pt-2" aria-label={tx("tablePersonas", lang)}>
        <h2 className="px-2 py-1 text-[13px] font-normal text-[var(--wx-sub)]">{tx("tablePersonas", lang)}</h2>
        <div className="tb-strip flex justify-between gap-1 overflow-x-auto">
          {PERSONAS.map((p) => (
            <PersonaPlate key={p.id} persona={p} lang={lang} onOpen={() => setProfile(p.id)} />
          ))}
        </div>
      </section>

      <CulturalDiscoveries lang={lang} />

      {/* feed */}
      <section aria-label={tx("momentsHeading", lang)}>
        {FEED.map((post) => {
          const isPersona = authorOf(post.authorId).persona;
          const pid = post.authorId as PersonaId;
          return (
            <PostCard
              key={post.id}
              post={post}
              lang={lang}
              myName={myName}
              userComments={comments[post.id] ?? []}
              onComment={(text) => void add(post, text)}
              onOpenProfile={isPersona ? () => setProfile(pid) : undefined}
              onOpenChat={isPersona ? () => openConversation(pid) : undefined}
            />
          );
        })}
        <p className="border-t border-[var(--wx-line)] bg-[var(--wx-soft)] px-4 py-6 text-center text-[13px] text-[var(--wx-faint)]">
          {t("feedEnd", lang)}
        </p>
      </section>

      <PersonaSheet persona={profile ? PERSONA_MAP[profile] : null} onClose={() => setProfile(null)} />
    </div>
  );
}
