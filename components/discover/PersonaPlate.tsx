/* eslint-disable @next/next/no-img-element -- static portrait plates from /public */
"use client";

import type { Lang, Persona } from "@/lib/types";
import { pick, t } from "@/lib/i18n";

/** Museum plate: 4:5 portrait, seal stamp, name, era and one trait. */
export function PersonaPlate({
  persona,
  lang,
  onOpen,
  index = 0,
}: {
  persona: Persona;
  lang: Lang;
  onOpen: () => void;
  index?: number;
}) {
  const fictional = persona.id === "artisan";
  return (
    <button
      type="button"
      onClick={onOpen}
      className="tb-plate fade-up group flex w-[172px] shrink-0 snap-start flex-col text-left min-[1200px]:w-auto"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <span className="tb-plate-frame relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-ivory-deep">
        <img
          src={persona.portrait}
          alt={pick(persona.name, lang)}
          className="size-full object-cover [filter:sepia(0.16)_saturate(0.92)] transition-transform duration-[260ms] ease-out group-hover:scale-[1.025]"
        />
        <span className="pointer-events-none absolute inset-[6px] border border-gold/45" aria-hidden />
        <span className="seal-stamp absolute right-2.5 top-2.5 size-7 rounded-[2px] text-[14px]" aria-hidden>
          {persona.seal}
        </span>
        {fictional ? (
          <span className="absolute bottom-2.5 left-2.5 rounded-[2px] bg-ink/75 px-1.5 py-0.5 text-[10px] tracking-[0.14em] text-[#f7f2e6]">
            {t("fictionalTag", lang)}
          </span>
        ) : null}
      </span>
      <span className="mt-3 truncate text-[9.5px] uppercase tracking-[0.2em] text-gold">{persona.latin}</span>
      <span className="mt-0.5 font-display text-[19px] leading-tight text-ink">{pick(persona.name, lang)}</span>
      <span className="mt-1 line-clamp-1 text-[12px] text-muted">{pick(persona.era, lang)}</span>
      <span className="mt-2 inline-flex w-fit rounded-[2px] border border-gold/35 px-1.5 py-0.5 text-[11px] text-ink-soft">
        {persona.traits[0] ? pick(persona.traits[0], lang) : null}
      </span>
    </button>
  );
}
