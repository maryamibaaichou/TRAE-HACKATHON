"use client";

import { ScrollText } from "lucide-react";
import type { FactCard as FactCardData, Lang } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { tx } from "@/components/shell/copy";

interface FactCardViewProps {
  title: string;
  body: string;
  year?: string;
  sourceNote?: string;
  lang: Lang;
  className?: string;
}

/** Presentational fact card: gold left rule, title, body, year, basis in small caps. */
export function FactCardView({ title, body, year, sourceNote, lang, className = "" }: FactCardViewProps) {
  return (
    <aside className={`tb-fact relative rounded-r-sm border-l-2 border-gold bg-ivory-deep/45 py-3.5 pl-4 pr-4 ${className}`}>
      <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.3em] text-gold">
        <ScrollText className="size-3.5" strokeWidth={1.5} aria-hidden />
        <span>{t("contextCard", lang)}</span>
        {year ? <span className="ml-auto normal-case tracking-[0.08em] text-muted">{year}</span> : null}
      </div>
      <h4 className="mt-2 font-display text-[16.5px] leading-snug text-ink">{title}</h4>
      <p className="mt-1.5 text-[14px] leading-[1.75] text-ink-soft">{body}</p>
      {sourceNote ? (
        <p className="mt-2.5 text-[11px] tracking-[0.06em] text-muted [font-variant:small-caps]">
          <span className="text-gold">{tx("basis", lang)} · </span>
          {sourceNote}
        </p>
      ) : null}
    </aside>
  );
}

/** Bilingual fact card from persona data. */
export function FactCard({ fact, lang, className }: { fact: FactCardData; lang: Lang; className?: string }) {
  return (
    <FactCardView
      title={pick(fact.title, lang)}
      body={pick(fact.body, lang)}
      year={fact.year}
      sourceNote={fact.sourceNote ? pick(fact.sourceNote, lang) : undefined}
      lang={lang}
      className={className}
    />
  );
}
