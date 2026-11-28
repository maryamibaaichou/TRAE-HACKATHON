"use client";

import { Trash2 } from "lucide-react";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";

/** Persistent "时空记忆": notes extracted from what the user told the personas. */
export function MemoryPanel() {
  const { lang, memory, clearMemory } = useApp();

  return (
    <section aria-label={t("memory", lang)} className="flex h-full flex-col">
      <div className="flex flex-col gap-0.5">
        <h2 className="font-display text-[19px] text-ink">{t("memory", lang)}</h2>
        {memory.length ? (
          <span className="text-[11px] tracking-[0.12em] text-gold">
            {t("memorySaved", lang)} · {memory.length}
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{t("memoryHint", lang)}</p>
      <div className="gold-rule my-3.5" />

      {memory.length ? (
        <ul className="flex flex-col gap-2.5">
          {memory.map((m) => (
            <li key={m.id} className="fade-up rounded-sm border border-gold/25 bg-ivory/70 px-3 py-2.5">
              <p className="text-[10.5px] uppercase tracking-[0.24em] text-gold">{pick(m.label, lang)}</p>
              <p className="mt-0.5 font-display text-[15.5px] text-ink">{m.value}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-sm border border-dashed border-gold/35 px-3 py-4 font-display text-[14px] leading-relaxed text-ink-soft">
          {t("memoryEmpty", lang)}
        </p>
      )}

      {memory.length ? (
        <button
          type="button"
          onClick={clearMemory}
          className="mt-4 inline-flex items-center gap-1.5 self-start text-[12.5px] text-muted transition-colors duration-200 hover:text-silk"
        >
          <Trash2 className="size-3.5" strokeWidth={1.5} aria-hidden />
          {t("memoryClear", lang)}
        </button>
      ) : null}
    </section>
  );
}
