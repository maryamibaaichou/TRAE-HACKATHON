"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, PenLine } from "lucide-react";
import { PERSONAS } from "@/lib/personas";
import type { PersonaId, StudioFeedback } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { WeavingStudio } from "./WeavingStudio";

export function CreateScreen() {
  const { lang } = useApp();
  const [activeId, setActiveId] = useState<PersonaId>("confucius");
  const persona = PERSONAS.find((p) => p.id === activeId)!;
  const challenge = persona.challenge!;

  const [drafts, setDrafts] = useState<Partial<Record<PersonaId, string>>>({});
  const [feedback, setFeedback] = useState<Partial<Record<PersonaId, StudioFeedback>>>({});
  const [loading, setLoading] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const draft = drafts[persona.id] ?? "";
  const result = feedback[persona.id];
  const limit = persona.id === "napoleon" ? 200 : persona.id === "dufu" ? 160 : 220;

  const textPersonas = useMemo(() => PERSONAS.filter((p) => p.track === "text"), []);

  const submit = async () => {
    if (draft.trim().length < 10 || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: persona.id, lang, draft }),
      });
      if (!res.ok) throw new Error("studio");
      const data = (await res.json()) as StudioFeedback;
      setFeedback((prev) => ({ ...prev, [persona.id]: data }));
    } catch {
      setError(t("errorGeneric", lang));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24 pt-8 sm:pt-10">
      <p className="text-[10px] uppercase tracking-[0.4em] text-gold">{t("navCreate", lang)}</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
        {t("createTitle", lang)}
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
        {t("createSub", lang)}
      </p>

      {/* persona picker */}
      <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
        {PERSONAS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setActiveId(p.id);
              setShowExample(false);
              setError(null);
            }}
            className={`flex w-[150px] shrink-0 items-center gap-2 rounded-sm border p-2 text-left transition-colors ${
              activeId === p.id
                ? "border-gold bg-paper shadow-[inset_0_0_0_1px_rgba(176,132,63,0.35)]"
                : "border-gold/20 bg-transparent hover:border-gold/50"
            }`}
          >
            <div className="size-10 shrink-0 overflow-hidden rounded-full border border-gold/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.portrait} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[13px]">{pick(p.name, lang)}</p>
              <p className="truncate text-[9px] uppercase tracking-[0.14em] text-muted">
                {p.track === "text" ? t("textTrack", lang) : t("weavingTrack", lang)}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="gold-rule my-6" />

      {persona.track === "weaving" ? (
        <WeavingStudio persona={persona} />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[330px_minmax(0,1fr)]">
          {/* brief */}
          <aside className="paper-panel h-fit rounded-sm p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{t("brief", lang)}</p>
            <h2 className="mt-1.5 font-display text-xl">{pick(challenge.title, lang)}</h2>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
              {pick(challenge.genre, lang)}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">
              {pick(challenge.brief, lang)}
            </p>
            <p className="mt-3 border-l border-gold/50 pl-2.5 font-display text-[13px] leading-relaxed text-ink">
              {pick(challenge.prompt, lang)}
            </p>

            <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-gold">
              {t("constraints", lang)}
            </p>
            <ul className="mt-2 space-y-1.5">
              {challenge.constraints.map((c) => (
                <li key={c.en} className="flex gap-1.5 text-[12px] leading-relaxed text-ink-soft">
                  <Check className="mt-0.5 size-3 shrink-0 text-gold" strokeWidth={2} />
                  {pick(c, lang)}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setShowExample((v) => !v)}
              className="mt-5 flex w-full items-center justify-between border-t border-gold/20 pt-3 text-[11px] text-muted hover:text-ink"
            >
              {t("example", lang)}
              <ChevronDown
                className={`size-3.5 transition-transform ${showExample ? "rotate-180" : ""}`}
              />
            </button>
            {showExample ? (
              <p className="mt-2 bg-ivory-deep/40 px-3 py-2 font-display text-[12px] leading-relaxed text-ink-soft">
                {pick(challenge.example, lang)}
              </p>
            ) : null}
          </aside>

          {/* writing desk */}
          <div className="min-w-0 space-y-5">
            <div className="paper-panel rounded-sm p-5">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-gold">
                  <PenLine className="size-3" strokeWidth={1.6} />
                  {t("yourDraft", lang)}
                </p>
                <p
                  className={`text-[10px] ${
                    draft.length > limit ? "text-silk" : "text-muted"
                  }`}
                >
                  {draft.length} / {limit}
                </p>
              </div>
              <textarea
                value={draft}
                onChange={(e) =>
                  setDrafts((prev) => ({ ...prev, [persona.id]: e.target.value }))
                }
                rows={9}
                maxLength={600}
                placeholder={t("draftPlaceholder", lang)}
                className="mt-3 w-full resize-y bg-transparent font-display text-[16px] leading-[1.9] text-ink outline-none placeholder:text-muted/60"
              />
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gold/20 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setDrafts((prev) => ({ ...prev, [persona.id]: pick(challenge.starter, lang) }))
                  }
                  className="border border-gold/35 px-3 py-1.5 text-[11px] text-ink-soft hover:border-gold"
                >
                  {t("useStarter", lang)}
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={loading || draft.trim().length < 10}
                  className="ml-auto bg-jade px-4 py-2 text-xs text-ivory transition-opacity disabled:opacity-40"
                >
                  {loading ? t("reviewing", lang) : t("submitDraft", lang)}
                </button>
              </div>
              {error ? <p className="mt-2 text-[11px] text-silk">{error}</p> : null}
            </div>

            {result ? (
              <div className="paper-panel fade-up rounded-sm p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-gold">
                      {t("feedback", lang)} · {pick(persona.name, lang)}
                      {result.source === "scripted" ? ` · ${t("studioScripted", lang)}` : ""}
                    </p>
                    <p className="mt-1.5 font-display text-[15px] leading-relaxed text-ink">
                      {result.verdict}
                    </p>
                  </div>
                  <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-gold/60">
                    <span className="font-display text-2xl leading-none text-jade">
                      {result.score}
                    </span>
                    <span className="mt-0.5 text-[8px] uppercase tracking-[0.16em] text-muted">
                      {t("score", lang)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {result.criteria.map((c) => (
                    <div key={c.label}>
                      <div className="flex items-baseline justify-between text-[11px]">
                        <span className="text-ink">{c.label}</span>
                        <span className="text-muted">{c.score}</span>
                      </div>
                      <div className="mt-1 h-1 bg-ivory-deep">
                        <div
                          className="h-full bg-gold"
                          style={{ width: `${Math.max(4, c.score)}%` }}
                        />
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                        {c.comment}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 bg-ivory-deep/45 px-3.5 py-3">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-gold">
                    {t("coachNote", lang)}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink">{result.coachNote}</p>
                </div>

                <div className="mt-3 border border-gold/30 px-3.5 py-3">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-gold">
                    {t("revision", lang)}
                  </p>
                  <p className="mt-1 whitespace-pre-line font-display text-[13px] leading-relaxed text-ink-soft">
                    {result.revision}
                  </p>
                </div>
              </div>
            ) : null}

            {textPersonas.length ? (
              <p className="px-1 text-[10px] leading-relaxed text-muted">
                {t("disclaimerLong", lang)}
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
