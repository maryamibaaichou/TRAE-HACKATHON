"use client";

import { useState } from "react";
import type { Lang, Persona } from "@/lib/types";
import { pick } from "@/lib/i18n";
import { getWorkshop, type WorkshopOption, type WorkshopStep } from "@/lib/workshops";
import { OptionalReview } from "./OptionalReview";
import { STUDIO_COPY, cardClass, eyebrowClass, factCardClass, ghostButton, nameClass, primaryButton } from "./ui";

interface Answer {
  step: WorkshopStep;
  option: WorkshopOption;
}

/**
 * One shared interactive workshop for Confucius, Napoleon, Du Fu and Ibn Battuta.
 * Choose, get an in-character reaction plus a historical note, and finish with
 * an artefact. No typing, no scores — the persona is a collaborator.
 */
export function ChoiceWorkshop({ persona, lang }: { persona: Persona; lang: Lang }) {
  const workshop = getWorkshop(persona.id);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  if (!workshop) return null;

  const step = workshop.steps[stepIndex];
  const picked = step?.options.find((option) => option.id === pickedId) ?? null;
  const isLast = stepIndex === workshop.steps.length - 1;

  function choose(option: WorkshopOption) {
    setPickedId(option.id);
    setAnswers((previous) => {
      const next = previous.filter((answer) => answer.step.id !== step.id);
      return [...next, { step, option }];
    });
  }

  function advance() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setStepIndex((index) => index + 1);
    setPickedId(null);
  }

  function restart() {
    setStepIndex(0);
    setAnswers([]);
    setPickedId(null);
    setFinished(false);
  }

  const poem =
    persona.id === "dufu"
      ? ["scene", "image", "mood"]
          .map((id) => answers.find((answer) => answer.step.id === id)?.option.fragment?.[lang])
          .filter(Boolean)
          .join("\n")
      : null;

  return (
    <div className="grid gap-6 min-[1024px]:grid-cols-2">
      <div className={`${cardClass} p-6`}>
        <div className="flex items-start gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={persona.portrait}
            alt={pick(persona.name, lang)}
            className="size-11 shrink-0 rounded-[2px] border border-[#E5E5E5] object-cover"
          />
          <div>
            <p className={eyebrowClass}>{workshop.title[lang]}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#3d3d3d]">
              {workshop.objective[lang]}
            </p>
          </div>
        </div>
        <p className="mt-3 border-l border-[#576B95] pl-3 text-[13px] italic text-[#888888]">
          {workshop.framing[lang]}
        </p>

        <div className="mt-5 flex items-center gap-1.5" aria-hidden>
          {workshop.steps.map((item, index) => (
            <span
              key={item.id}
              className={`h-1 flex-1 rounded-full ${
                finished || index < stepIndex ? "bg-[#07C160]" : index === stepIndex ? "bg-[#07C160]" : "bg-[#E5E5E5]"
              }`}
            />
          ))}
        </div>

        {!finished && step ? (
          <div className="mt-5">
            <p className="text-[17px] leading-relaxed text-[#191919]">
              {step.prompt[lang]}
            </p>
            <div className="mt-4 space-y-2">
              {step.options.map((option) => {
                const active = pickedId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => choose(option)}
                    aria-pressed={active}
                    className={`w-full rounded-sm border px-4 py-3 text-left text-[14px] leading-relaxed transition-colors duration-200 ${
                      active
                        ? "border-[#07C160] bg-[#07C160]/10 text-[#191919]"
                        : "border-[#E5E5E5] bg-white text-[#3d3d3d] hover:border-[#07C160] hover:text-[#07C160]"
                    }`}
                  >
                    {option.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {finished ? (
          <div className="mt-5">
            <button type="button" onClick={restart} className={ghostButton}>
              {STUDIO_COPY.restart[lang]}
            </button>
          </div>
        ) : null}
      </div>

      <div className={`${cardClass} p-6`}>
        {!finished ? (
          picked ? (
            <div>
              <p className={`text-[14px] font-semibold ${nameClass}`}>{pick(persona.name, lang)}</p>
              <p className="mt-2 text-[16px] leading-relaxed text-[#191919]">
                {picked.reaction[lang]}
              </p>
              <div className={`${factCardClass} mt-4 p-4`}>
                <p className={eyebrowClass}>{STUDIO_COPY.historyNote[lang]}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#3d3d3d]">
                  {picked.note[lang]}
                </p>
              </div>
              <button type="button" onClick={advance} className={`${primaryButton} mt-5 w-full`}>
                {isLast ? STUDIO_COPY.artefact[lang] : STUDIO_COPY.continue[lang]}
              </button>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center py-10 text-center text-sm text-[#888888]">
              {workshop.objective[lang]}
            </div>
          )
        ) : (
          <div>
            <p className={eyebrowClass}>{STUDIO_COPY.artefact[lang]}</p>
            <h3 className="mt-2 text-xl text-[#191919]">
              {workshop.finale.title[lang]}
            </h3>
            {poem ? (
              <p className="mt-4 whitespace-pre-line text-[17px] leading-8 text-[#191919]">
                {poem}
              </p>
            ) : (
              <div className="mt-4">
                <p className={eyebrowClass}>{STUDIO_COPY.yourChoices[lang]}</p>
                <ul className="mt-2 space-y-1.5">
                  {answers.map((answer) => (
                    <li key={answer.step.id} className="flex items-start gap-2 text-sm text-[#3d3d3d]">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-[#07C160]" aria-hidden />
                      {answer.option.label[lang]}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[15px] leading-relaxed text-[#191919]">
                  {answers[answers.length - 1]?.option.reaction[lang]}
                </p>
              </div>
            )}
            <div className={`${factCardClass} mt-5 p-4`}>
              <p className={eyebrowClass}>{STUDIO_COPY.historyNote[lang]}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#3d3d3d]">
                {workshop.finale.takeaway[lang]}
              </p>
            </div>
            <OptionalReview persona={persona} lang={lang} seedText={poem ?? undefined} />
          </div>
        )}
      </div>
    </div>
  );
}
