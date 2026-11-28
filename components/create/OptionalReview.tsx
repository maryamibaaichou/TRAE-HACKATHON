"use client";

import { useState } from "react";
import type { Lang, Persona, StudioFeedback } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { withDeadline } from "@/lib/ai/deadline";
import { rubricFor } from "@/lib/ai/prompt";
import { FeedbackPanel } from "./FeedbackPanel";
import { STUDIO_COPY, inputClass, primaryButton } from "./ui";

/**
 * Optional free-writing corner. The workshops never require typing; this keeps
 * the AI critique one click away for anyone who wants their own words read.
 */
export function OptionalReview({
  persona,
  lang,
}: {
  persona: Persona;
  lang: Lang;
}) {
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState<StudioFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (draft.trim().length < 10 || loading) return;
    setLoading(true);
    setError(null);
    try {
      const data = await withDeadline(async (signal) => {
        const res = await fetch("/api/studio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ personaId: persona.id, lang, draft }),
          signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const value: unknown = await res.json();
        if (!value || typeof value !== "object") throw new Error("Invalid critique");
        const result = value as StudioFeedback;
        if (typeof result.score !== "number" || !Number.isFinite(result.score) ||
          typeof result.verdict !== "string" || typeof result.coachNote !== "string" ||
          typeof result.revision !== "string" || !Array.isArray(result.criteria) ||
          result.criteria.length !== 3 || !result.criteria.every((criterion) =>
            criterion && typeof criterion.label === "string" && typeof criterion.comment === "string" &&
            typeof criterion.score === "number" && Number.isFinite(criterion.score)) ||
          (result.source !== "live" && result.source !== "scripted")) throw new Error("Invalid critique");
        return result;
      }, 10_000);
      setFeedback(data);
    } catch {
      setError(t("errorGeneric", lang));
    } finally {
      setLoading(false);
    }
  }

  return (
    <details className="group mt-4">
      <summary className="cursor-pointer list-none text-[12px] text-[#888888] transition-colors hover:text-[#07C160]">
        {STUDIO_COPY.writeOwn[lang]}
      </summary>
      <div className="mt-3">
        {persona.challenge ? (
          <div className="mb-3 space-y-2 text-[13px] leading-relaxed text-[#3d3d3d]">
            <p className="font-medium">{pick(persona.challenge.title, lang)}</p>
            <p>{pick(persona.challenge.brief, lang)}</p>
            <p>{pick(persona.challenge.prompt, lang)}</p>
            <ul className="list-inside list-disc">
              {persona.challenge.constraints.map((constraint, index) => <li key={index}>{pick(constraint, lang)}</li>)}
            </ul>
            <p>{STUDIO_COPY.criteria[lang]}: {rubricFor(persona.id, lang).join(" · ")}</p>
          </div>
        ) : null}
        <textarea
          aria-label={t("yourDraft", lang)}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={4}
          className={`${inputClass} resize-y text-sm`}
          placeholder={t("draftPlaceholder", lang)}
        />
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={submit}
            disabled={loading || draft.trim().length < 10}
            className={primaryButton}
          >
            {loading ? t("thinking", lang) : t("submitDraft", lang)}
          </button>
          <span className="text-[11px] text-[#888888]">
            {draft.trim().length} {STUDIO_COPY.characters[lang]}
          </span>
        </div>
        {error ? (
          <p role="alert" className="mt-2 text-sm text-[#FA5151]">
            {error}
          </p>
        ) : null}
        {feedback ? (
          <div className="mt-4">
            <FeedbackPanel feedback={feedback} lang={lang} />
          </div>
        ) : null}
      </div>
    </details>
  );
}
