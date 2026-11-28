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
 * The single Create screen. Two tracks, one shell:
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
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={eyebrowClass}>
            {t("appLatin", lang)} · {t("navCreate", lang)}
          </p>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            {t("createTitle", lang)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            {t("createSub", lang)}
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-gold/30 px-2.5 py-1 text-ink-soft">
            <span className="size-1.5 rounded-full bg-gold" />
            {t("textTrack", lang)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-silk/30 px-2.5 py-1 text-ink-soft">
            <span className="size-1.5 rounded-full bg-silk" />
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
          className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6"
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
                className={`group flex flex-col items-center gap-2 rounded-[2px] border px-2 py-3 text-center transition-all duration-200 ${
                  selected
                    ? "border-gold bg-ivory-deep/70 shadow-[0_10px_24px_-18px_rgba(30,27,22,0.8)]"
                    : "border-transparent hover:border-gold/35 hover:bg-ivory-deep/30"
                }`}
              >
                <span
                  className={`relative size-12 overflow-hidden rounded-full border transition-colors duration-200 ${
                    selected ? "border-gold" : "border-gold/30"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.portrait}
                    alt={pick(item.name, lang)}
                    className="size-full object-cover"
                  />
                  {selected ? (
                    <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/70" />
                  ) : null}
                </span>
                <span className="text-xs font-medium leading-tight text-ink">
                  {pick(item.name, lang)}
                </span>
                <span
                  className={`text-[10px] leading-none ${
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
