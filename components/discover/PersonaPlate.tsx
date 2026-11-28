"use client";

import type { Lang, Persona } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { Avatar } from "@/components/discover/Portrait";

/** Compact persona entry for the "six at the table" row: avatar, name, era. */
export function PersonaPlate({ persona, lang, onOpen }: { persona: Persona; lang: Lang; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="wx-cell flex w-[84px] shrink-0 flex-col items-center gap-1.5 rounded-lg px-1 py-2 text-center"
    >
      <span className="relative">
        <Avatar persona={persona} lang={lang} size={56} />
        {persona.id === "artisan" ? (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-[var(--wx-amber)] px-1 text-[9.5px] leading-[14px] text-white">
            {t("fictionalTag", lang)}
          </span>
        ) : null}
      </span>
      <span className="min-h-8 w-full whitespace-normal break-words text-[13px] font-medium leading-4">{pick(persona.name, lang)}</span>
      <span className="-mt-1 w-full whitespace-normal text-[11px] leading-4 text-[var(--wx-faint)]">{pick(persona.traits[0] ?? persona.era, lang)}</span>
    </button>
  );
}
