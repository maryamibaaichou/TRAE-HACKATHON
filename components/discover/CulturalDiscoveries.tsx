"use client";

import type { Lang } from "@/lib/types";
import { DISCOVERIES } from "@/lib/content/discoveries";
import { SOURCED_FACTS } from "@/lib/content/sources";
import { toFactCard } from "@/lib/content/content.types";
import { pick, t } from "@/lib/i18n";
import { FactCard } from "./FactCard";

/** Native disclosure keeps the Moments feed compact and the evidence inspectable. */
export function CulturalDiscoveries({ lang }: { lang: Lang }) {
  return (
    <section className="border-b-8 border-[var(--wx-soft)] px-4 py-4 min-[600px]:px-5" aria-labelledby="cultural-discoveries">
      <details>
      <summary className="cursor-pointer text-[var(--wx-blue)]">
        <h2 id="cultural-discoveries" className="inline text-[15px] font-semibold">{t("discoveries", lang)}<span className="ml-2 text-[12px] font-normal text-[var(--wx-sub)]">{t("discoveryCount", lang)}</span></h2>
      </summary>
      <p className="py-2 text-[13px] text-[var(--wx-sub)]">{t("discoveryIndexHint", lang)}</p>
      {DISCOVERIES.map((discovery) => (
        <details key={discovery.id} className="border-b border-[var(--wx-line)] py-2 last:border-b-0">
          <summary className="cursor-pointer text-[14px] font-medium leading-relaxed">{pick(discovery.title, lang)}</summary>
          <div className="space-y-3 pt-3 text-[14px] leading-relaxed">
            <p className="font-medium">{pick(discovery.hook, lang)}</p>
            <p>{pick(discovery.story, lang)}</p>
            <p className="border-l-2 border-[var(--wx-green)] pl-3 text-[var(--wx-sub)]">{pick(discovery.bridge, lang)}</p>
            <p><strong>{t("discoveryQuestion", lang)}: </strong>{pick(discovery.teach.question, lang)}</p>
            <p><strong>{t("discoveryTask", lang)}: </strong>{pick(discovery.teach.task, lang)}</p>
            {discovery.facts.map((id) => <FactCard key={id} fact={toFactCard(SOURCED_FACTS[id])} lang={lang} />)}
          </div>
        </details>
      ))}
      </details>
    </section>
  );
}
