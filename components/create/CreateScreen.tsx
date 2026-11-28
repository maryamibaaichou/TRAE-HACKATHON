"use client";

import { useState } from "react";
import type { PersonaId } from "@/lib/types";
import { PERSONAS } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { ChoiceWorkshop } from "./ChoiceWorkshop";
import { AdaWorkshop } from "./AdaWorkshop";
import { AjinWorkshop } from "./AjinWorkshop";
import { WeavingStudio } from "./WeavingStudio";
import { STUDIO_COPY, eyebrowClass, nameClass } from "./ui";

const MODE_LABELS: Record<PersonaId, keyof typeof STUDIO_COPY> = {
  confucius: "modeEthics", napoleon: "modeStrategy", dufu: "modePoetry",
  ibnbattuta: "modeTravel", ada: "modeCode", artisan: "modeWeaving",
};

/**
 * The single Create screen, rendered inside Dev 2's AppShell <main>.
 * WeChat Moments styling: round avatar row, link-blue names, green active ring.
 * Four choice workshops, Ada's card puzzles and A-Jin's exportable loom.
 */
export function CreateScreen({
  initialPersona,
}: {
  initialPersona?: PersonaId;
} = {}) {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState<PersonaId>(initialPersona ?? "confucius");
  const persona = PERSONAS.find((item) => item.id === activeId) ?? PERSONAS[0];

  return (
    <section className="min-w-0 px-4 py-6 min-[900px]:px-0 min-[900px]:py-0">
      <header>
        <h1 className="text-[20px] font-semibold text-[#191919]">
          {t("createTitle", lang)}
        </h1>
        <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-[#666666]">
          {t("createSub", lang)}
        </p>
      </header>

      <div className="mt-5 border-t border-[#E5E5E5] pt-5">
        <p className={eyebrowClass}>{t("chooseGuide", lang)}</p>
        <div
          role="radiogroup"
          aria-label={t("chooseGuide", lang)}
          className="mt-3 grid grid-cols-3 gap-y-4 min-[900px]:grid-cols-6"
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
                className="group flex min-w-0 flex-col items-center text-center"
              >
                <span
                  className={`relative block size-14 overflow-hidden rounded-full bg-[#F7F7F7] transition-all duration-200 ${
                    selected
                      ? "ring-2 ring-[#07C160] ring-offset-2"
                      : "ring-1 ring-[#E5E5E5] ring-offset-2 group-hover:ring-[#07C160]/60"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.portrait}
                    alt={pick(item.name, lang)}
                    className="size-full object-cover"
                  />
                </span>
                <span className={`mt-2 text-[12px] font-medium ${nameClass}`}>
                  {pick(item.name, lang)}
                </span>
                <span className="mt-0.5 text-[10px] text-[#B2B2B2]">
                  {STUDIO_COPY[MODE_LABELS[item.id]][lang]}
                  {item.id === "artisan" ? ` · ${t("fictionalTag", lang)}` : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>


      <div className="mt-8">
        {PERSONAS.filter((item) => item.track === "text").map((item) => (
          <div key={item.id} hidden={persona.id !== item.id}>
            <ChoiceWorkshop persona={item} lang={lang} />
          </div>
        ))}
        <div hidden={persona.id !== "ada"}>
          <AdaWorkshop persona={PERSONAS.find((item) => item.id === "ada")!} lang={lang} />
        </div>
        <div hidden={persona.id !== "artisan"}>
          <AjinWorkshop persona={PERSONAS.find((item) => item.id === "artisan")!} lang={lang} />
          <details className="mt-5">
            <summary className="cursor-pointer text-[14px] text-[#576B95]">{STUDIO_COPY.freeWeaving[lang]}</summary>
            <div className="mt-4"><WeavingStudio persona={PERSONAS.find((item) => item.id === "artisan")!} lang={lang} showCommission={false} /></div>
          </details>
        </div>

      </div>
    </section>
  );
}
