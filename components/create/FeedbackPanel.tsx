"use client";

import { useState } from "react";
import { Check, Copy, PenLine } from "lucide-react";
import type { Lang, StudioFeedback } from "@/lib/types";
import { t } from "@/lib/i18n";
import { STUDIO_COPY, cardClass, eyebrowClass, factCardClass, ghostButton } from "./ui";

function toPercent(value: number): number {
  // The API may score out of 100 or out of 10; both render honestly.
  const scaled = value <= 10 ? value * 10 : value;
  return Math.max(0, Math.min(100, scaled));
}

export function FeedbackPanel({
  feedback,
  lang,
  onTryAgain,
}: {
  feedback: StudioFeedback;
  lang: Lang;
  onTryAgain?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const scorePct = toPercent(feedback.score);
  const offset = circumference - (scorePct / 100) * circumference;

  async function copyRevision() {
    try {
      await navigator.clipboard.writeText(feedback.revision);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`${cardClass} fade-up p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={eyebrowClass}>{t("feedback", lang)}</p>
        <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-[#888888]">
          <span
            className={`size-1.5 rounded-full ${
              feedback.source === "scripted" ? "bg-[#07C160]" : "bg-[#576B95]"
            }`}
          />
          {feedback.source === "scripted"
            ? t("studioScripted", lang)
            : t("live", lang)}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex shrink-0 flex-col items-center">
          <div className="relative size-[92px]">
            <svg viewBox="0 0 92 92" className="size-full -rotate-90">
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="rgba(176,132,63,0.18)"
                strokeWidth="2"
              />
              <circle
                cx="46"
                cy="46"
                r={radius}
                fill="none"
                stroke="#07C160"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl leading-none text-[#191919]">
                {Math.round(feedback.score)}
              </span>
              <span className="mt-1 text-[9px] tracking-[0.2em] text-[#07C160]">
                {t("score", lang)}
              </span>
            </span>
          </div>
        </div>

        <blockquote className="flex-1 border-l border-[#E5E5E5] pl-4 text-lg leading-relaxed text-[#191919]">
          {feedback.verdict}
        </blockquote>
      </div>

      <div className="mt-6 space-y-3">
        <p className={eyebrowClass}>{STUDIO_COPY.criteria[lang]}</p>
        {feedback.criteria.map((criterion, index) => (
          <div key={`${criterion.label}-${index}`}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-xs font-medium text-[#191919]">{criterion.label}</span>
              <span className="text-[11px] tabular-nums text-[#888888]">
                {Math.round(criterion.score)}
              </span>
            </div>
            <div className="mt-1 h-[3px] w-full bg-[#EDEDED]">
              <div
                className="h-full bg-[#07C160] transition-all duration-300"
                style={{ width: `${toPercent(criterion.score)}%` }}
              />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#3d3d3d]">
              {criterion.comment}
            </p>
          </div>
        ))}
      </div>

      <div className={`${factCardClass} mt-6 p-4`}>
        <p className={eyebrowClass}>{t("coachNote", lang)}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#191919]">
          {feedback.coachNote}
        </p>
      </div>

      <div className="mt-4 rounded-[2px] border border-ink/15 p-4">
        <div className="flex items-center justify-between gap-3">
          <p className={eyebrowClass}>{t("revision", lang)}</p>
          <button type="button" className={ghostButton} onClick={copyRevision}>
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? STUDIO_COPY.copied[lang] : STUDIO_COPY.copy[lang]}
          </button>
        </div>
        <p className="mt-2 text-sm leading-7 text-[#3d3d3d]">
          {feedback.revision}
        </p>
      </div>

      {onTryAgain ? (
        <button
          type="button"
          className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#3d3d3d] transition-colors duration-200 hover:text-[#191919]"
          onClick={onTryAgain}
        >
          <PenLine className="size-3.5" />
          {t("tryAgain", lang)}
        </button>
      ) : null}
    </div>
  );
}
