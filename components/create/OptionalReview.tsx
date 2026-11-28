"use client";

import { useState } from "react";
import type { Lang, Persona, StudioFeedback } from "@/lib/types";
import { t } from "@/lib/i18n";
import { FeedbackPanel } from "./FeedbackPanel";
import { STUDIO_COPY, inputClass, primaryButton } from "./ui";

/**
 * Optional free-writing corner. The workshops never require typing; this keeps
 * the AI critique one click away for anyone who wants their own words read.
 */
export function OptionalReview({
  persona,
  lang,
  seedText,
}: {
  persona: Persona;
  lang: Lang;
  seedText?: string;
}) {
  const [draft, setDraft] = useState(seedText ?? "");
  const [feedback, setFeedback] = useState<StudioFeedback | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!draft.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: persona.id, lang, draft }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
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
        <textarea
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
            disabled={loading || !draft.trim()}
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
