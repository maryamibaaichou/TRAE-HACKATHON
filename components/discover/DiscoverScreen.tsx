"use client";

import { useState } from "react";
import type { PersonaId, PersonaPost } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { PersonaPlate } from "@/components/discover/PersonaPlate";
import { PostCard } from "@/components/discover/PostCard";
import { PersonaSheet } from "@/components/discover/PersonaSheet";
import { tx } from "@/components/shell/copy";

/** Interleave posts by index so the feed mixes voices: p1[0], p2[0], …, p1[1], … */
function interleave(): PersonaPost[] {
  const lists = PERSONAS.map((p) => p.posts);
  const max = Math.max(...lists.map((l) => l.length));
  const out: PersonaPost[] = [];
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

const FEED = interleave();

export function DiscoverScreen() {
  const { lang, openConversation } = useApp();
  const [profile, setProfile] = useState<PersonaId | null>(null);

  return (
    <div className="tb-discover">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.42em] text-gold">TIMEBRIDGE · {t("todayInHistory", lang)}</p>
          <h1 className="mt-2 font-display text-[40px] leading-none text-ink min-[600px]:text-[46px]">{t("discoverTitle", lang)}</h1>
          <p className="mt-3 max-w-xl font-display text-[16px] leading-relaxed text-ink-soft">{t("discoverSub", lang)}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-jade/30 bg-jade/5 px-3 py-1 text-[12px] tracking-[0.12em] text-jade">
          <span className="size-1.5 rounded-full bg-jade" aria-hidden />
          {t("track", lang)}
        </span>
      </header>

      <section className="mt-9" aria-label={tx("tablePersonas", lang)}>
        <div className="mb-4 flex items-center gap-4">
          <h2 className="shrink-0 font-display text-[15px] tracking-[0.2em] text-ink-soft">{tx("tablePersonas", lang)}</h2>
          <div className="gold-rule flex-1" />
        </div>
        <div className="tb-strip -mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 min-[1200px]:mx-0 min-[1200px]:grid min-[1200px]:grid-cols-6 min-[1200px]:overflow-visible min-[1200px]:px-0">
          {PERSONAS.map((p, i) => (
            <PersonaPlate key={p.id} persona={p} lang={lang} index={i} onOpen={() => setProfile(p.id)} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-[700px]" aria-label={tx("momentsHeading", lang)}>
        <div className="mb-5 flex items-center gap-4">
          <div className="gold-rule flex-1" />
          <h2 className="font-display text-[15px] tracking-[0.2em] text-ink-soft">{tx("momentsHeading", lang)}</h2>
          <div className="gold-rule flex-1" />
        </div>
        <div className="flex flex-col gap-6">
          {FEED.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              lang={lang}
              index={i}
              onOpenProfile={() => setProfile(post.personaId)}
              onOpenChat={() => openConversation(post.personaId)}
            />
          ))}
        </div>
        <p className="mt-10 text-center font-display text-[15px] italic text-muted">{t("feedEnd", lang)}</p>
      </section>

      <PersonaSheet persona={profile ? PERSONA_MAP[profile] : null} onClose={() => setProfile(null)} />
    </div>
  );
}
