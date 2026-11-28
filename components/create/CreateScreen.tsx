"use client";

import { useState } from "react";
import type { PersonaId, StudioFeedback } from "@/lib/types";
import { PERSONAS } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { TextStudio } from "./TextStudio";
import { WeavingStudio } from "./WeavingStudio";
import { STUDIO_COPY, eyebrowClass } from "./ui";

/**
 * The single Create screen, rendered inside Dev 2's AppShell <main>.
 * Two tracks, one shell:
 *   text    — Confucius, Napoleon, Du Fu, Ibn Battuta
 *   weaving — Ada Lovelace, A-Jin (fictional Han-era weaver)
 * Drafts and critiques are kept per persona so switching never loses work.
 */
export function CreateScreen({
  initialPersona,
}: {
  initialPersona?: PersonaId;
} = {}) {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState<PersonaId>(initialPersona ?? "confucius");
  const [drafts, setDrafts] = useState<Partial<Record<PersonaId, string>>>({});
  const [critiques, setCritiques] = useState<
    Partial<Record<PersonaId, StudioFeedback>>
  >({});

  const persona = PERSONAS.find((item) => item.id === activeId) ?? PERSONAS[0];

  return (
    <section className="min-w-0 px-4 py-6 min-[900px]:px-0 min-[900px]:py-0">
      <header>
        <p className="text-[11px] uppercase tracking-[0.42em] text-gold">
          TIMEBRIDGE
        </p>
        <h1 className="mt-2 font-display text-[40px] leading-none text-ink min-[600px]:text-[46px]">
          {t("createTitle", lang)}
        </h1>
        <p className="mt-3 max-w-2xl font-display text-[16px] leading-relaxed text-ink-soft">
          {t("createSub", lang)}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ivory/70 px-3 py-1 text-[12px] text-ink-soft">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {t("textTrack", lang)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-silk/30 bg-ivory/70 px-3 py-1 text-[12px] text-ink-soft">
            <span className="size-1.5 rounded-full bg-silk" aria-hidden />
            {t("weavingTrack", lang)}
          </span>
        </div>
      </header>

      <div className="gold-rule my-6" />

      <div>
        <p className={eyebrowClass}>{t("chooseGuide", lang)}</p>
        <div
          role="radiogroup"
          aria-label={t("chooseGuide", lang)}
          className="mt-3 grid grid-cols-3 gap-3 min-[900px]:grid-cols-6"
        >
          {PERSONAS.map((item) => {
            const selected = item.id === persona.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setActiveId(item.id)}
                className="group flex min-w-0 flex-col text-left"
              >
                <span
                  className={`relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-ivory-deep transition-all duration-200 ${
                    selected
                      ? "shadow-[0_12px_26px_-18px_rgba(30,27,22,0.9)] ring-2 ring-gold"
                      : "ring-1 ring-gold/25 group-hover:ring-gold/60"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.portrait}
                    alt={pick(item.name, lang)}
                    className="size-full object-cover [filter:sepia(0.16)_saturate(0.92)] transition-transform duration-[260ms] ease-out group-hover:scale-[1.025]"
                  />
                  <span
                    className="pointer-events-none absolute inset-[6px] border border-gold/45"
                    aria-hidden
                  />
                  <span
                    className="seal-stamp absolute right-2 top-2 size-6 rounded-[2px] text-[12px]"
                    aria-hidden
                  >
                    {item.seal}
                  </span>
                  {item.id === "artisan" ? (
                    <span className="absolute bottom-2 left-2 rounded-[2px] bg-ink/75 px-1.5 py-0.5 text-[9px] tracking-[0.14em] text-[#f7f2e6]">
                      {t("fictionalTag", lang)}
                    </span>
                  ) : null}
                </span>
                <span className="mt-2 truncate text-[9px] uppercase tracking-[0.2em] text-gold">
                  {item.latin}
                </span>
                <span className="mt-0.5 truncate font-display text-[15px] leading-tight text-ink">
                  {pick(item.name, lang)}
                </span>
                <span
                  className={`mt-1 text-[10px] ${
                    item.track === "text" ? "text-gold" : "text-silk"
                  }`}
                >
                  {item.track === "text"
                    ? STUDIO_COPY.trackText[lang]
                    : STUDIO_COPY.trackWeaving[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        {persona.track === "text" ? (
          <TextStudio
            key={persona.id}
            persona={persona}
            lang={lang}
            draft={drafts[persona.id] ?? ""}
            onDraftChange={(value) =>
              setDrafts((previous) => ({ ...previous, [persona.id]: value }))
            }
            critique={critiques[persona.id]}
            onCritique={(value) =>
              setCritiques((previous) => ({ ...previous, [persona.id]: value }))
            }
          />
        ) : (
          <WeavingStudio persona={persona} lang={lang} />
        )}
      </div>
    </section>
  );
}
