"use client";

import { useState } from "react";
import { Feather, ScrollText, Send, Square } from "lucide-react";
import type {
  Lang,
  Persona,
  StudioFeedback,
} from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { FeedbackPanel } from "./FeedbackPanel";
import {
  STUDIO_COPY,
  cardClass,
  eyebrowClass,
  primaryButton,
  quietButton,
} from "./ui";

function limitFrom(constraints: { zh: string; en: string }[], lang: Lang): number {
  for (const constraint of constraints) {
    const match = pick(constraint, lang).match(/\d+/g);
    if (match) return Math.max(...match.map(Number));
  }
  return 0;
}

function isStudioFeedback(value: unknown): value is StudioFeedback {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Partial<StudioFeedback>;
  return (
    typeof candidate.score === "number" &&
    typeof candidate.verdict === "string" &&
    Array.isArray(candidate.criteria) &&
    typeof candidate.coachNote === "string" &&
    typeof candidate.revision === "string" &&
    (candidate.source === "live" || candidate.source === "scripted")
  );
}

export function TextStudio({
  persona,
  lang,
  draft,
  onDraftChange,
  critique,
  onCritique,
}: {
  persona: Persona;
  lang: Lang;
  draft: string;
  onDraftChange: (value: string) => void;
  critique?: StudioFeedback;
  onCritique: (value: StudioFeedback) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const challenge = persona.challenge;

  if (!challenge) return null;

  const limit = limitFrom(challenge.constraints, lang);
  const count = Array.from(draft.trim()).length;
  const canSubmit = count >= 10 && !loading;

  async function submit() {
    if (!canSubmit) return;
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch("/api/studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          personaId: persona.id,
          lang,
          draft: draft.trim(),
        }),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      const data: unknown = await response.json();
      if (!isStudioFeedback(data)) throw new Error("malformed critique");
      onCritique(data);
    } catch {
      // Keep the draft: a failed critique must never cost the user their text.
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
      <aside className={`${cardClass} relative p-6 sm:p-7`}>
        <span className="seal-stamp absolute right-5 top-5 size-10 rounded-[2px] text-lg">
          {persona.seal}
        </span>
        <p className={eyebrowClass}>{STUDIO_COPY.commission[lang]}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-[2px] border border-gold/35 px-2 py-0.5 text-[10px] tracking-[0.18em] text-gold">
          {pick(challenge.genre, lang)}
        </p>
        <h2 className="mt-3 pr-12 font-display text-2xl leading-snug text-ink">
          {pick(challenge.title, lang)}
        </h2>

        <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>{pick(challenge.brief, lang)}</p>
          <div className="border-l border-gold/50 pl-3">
            <p className="font-display text-[15px] leading-relaxed text-ink">
              {pick(challenge.prompt, lang)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className={eyebrowClass}>{t("constraints", lang)}</p>
          <ul className="mt-2 space-y-2">
            {challenge.constraints.map((constraint, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft"
              >
                <Square className="mt-0.5 size-3 shrink-0 text-gold" />
                <span>{pick(constraint, lang)}</span>
              </li>
            ))}
          </ul>
        </div>

        <details className="mt-6 border-t border-gold/20 pt-4">
          <summary className="cursor-pointer text-[11px] tracking-[0.2em] text-gold">
            {t("example", lang)}
          </summary>
          <p className="mt-2 font-display text-sm leading-7 text-ink-soft">
            {pick(challenge.example, lang)}
          </p>
        </details>
      </aside>

      <div className="space-y-5">
        <div className={`${cardClass} p-5 sm:p-6`}>
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="studio-draft"
              className="inline-flex items-center gap-2 font-display text-lg text-ink"
            >
              <Feather className="size-4 text-gold" />
              {t("yourDraft", lang)}
            </label>
            <button
              type="button"
              className={quietButton}
              onClick={() => onDraftChange(pick(challenge.starter, lang))}
            >
              <ScrollText className="size-3.5" />
              {t("useStarter", lang)}
            </button>
          </div>

          <textarea
            id="studio-draft"
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            placeholder={t("draftPlaceholder", lang)}
            rows={9}
            className="mt-3 w-full resize-y rounded-[2px] border border-gold/25 bg-ivory/50 p-4 font-display text-[15px] leading-7 text-ink outline-none transition-colors duration-200 placeholder:text-muted-foreground/70 focus:border-gold/70"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              <span className={limit > 0 && count > limit ? "text-silk" : ""}>
                {count}
              </span>
              {limit > 0 ? ` / ${limit}` : null}{" "}
              {STUDIO_COPY.characters[lang]}
              {count < 10 ? (
                <span className="ml-2 text-muted-foreground/80">
                  {t("emptyDraft", lang)}
                </span>
              ) : null}
            </p>
            <button
              type="button"
              className={primaryButton}
              onClick={submit}
              disabled={!canSubmit}
            >
              <Send className="size-4" />
              {loading ? t("reviewing", lang) : t("submitDraft", lang)}
            </button>
          </div>

          {failed ? (
            <p role="alert" className="mt-3 text-xs text-silk">
              {t("errorGeneric", lang)}
            </p>
          ) : null}
        </div>

        {critique ? (
          <FeedbackPanel
            feedback={critique}
            lang={lang}
            onTryAgain={() =>
              document.getElementById("studio-draft")?.focus()
            }
          />
        ) : (
          <div className={`${cardClass} border-dashed p-6`}>
            <p className="text-sm text-muted-foreground">
              {STUDIO_COPY.noResult[lang]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
