"use client";

import { BookOpen } from "lucide-react";
import type { FactCard as FactCardData, Lang } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { tx } from "@/components/shell/copy";
import { SOURCED_FACTS } from "@/lib/content/sources";

interface FactCardViewProps {
  title: string;
  body: string;
  year?: string;
  sourceNote?: string;
  lang: Lang;
  className?: string;
}

/** WeChat-style fact card: soft grey card with a blue left rule. */
export function FactCardView({ title, body, year, sourceNote, lang, className = "" }: FactCardViewProps) {
  // Links come only from the curated registry, including model-selected cards.
  const reference = Object.values(SOURCED_FACTS).find((fact) =>
    fact.body[lang] === body)?.source;
  const date = year?.includes(" / ") ? year.split(" / ")[lang === "zh" ? 0 : 1]
    : lang === "en" ? year?.replace(/^约/, "c. ") : year;
  return (
    <aside className={`tb-fact rounded-[4px] border-l-[3px] border-[var(--wx-blue)] bg-[var(--wx-soft)] px-3 py-2.5 ${className}`}>
      <p className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--wx-blue)]">
        <BookOpen className="size-3.5" strokeWidth={1.8} aria-hidden />
        {t("contextCard", lang)}
        {date ? <span className="ml-auto font-normal text-[var(--wx-faint)]">{date}</span> : null}
      </p>
      <h4 className="mt-1 text-[14.5px] font-semibold leading-snug">{title}</h4>
      <p className="mt-0.5 text-[14px] leading-[1.6] text-[#4c4c4c]">{body}</p>
      {sourceNote ? (
        <p className="mt-1.5 text-[12px] text-[var(--wx-sub)]">
          {tx("basis", lang)}
          {lang === "zh" ? "：" : ": "}
          {sourceNote}
        </p>
      ) : null}
      {reference?.url && /^https?:\/\//.test(reference.url) ? (
        <a href={reference.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[12px] text-[var(--wx-blue)] underline">
          {t("sourceReference", lang)}
        </a>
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
