"use client";

import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";

/** "时空记忆" as a WeChat settings-style group: label on the left, value on the right. */
export function MemoryPanel() {
  const { lang, memory, clearMemory } = useApp();

  return (
    <section aria-label={t("memory", lang)} className="flex flex-col">
      <h2 className="px-4 pb-1.5 pt-3 text-[13px] font-normal text-[var(--wx-sub)]">
        {t("memory", lang)}
        {memory.length ? ` · ${t("memorySaved", lang)} ${memory.length}` : ""}
      </h2>

      <div className="bg-white">
        {memory.length ? (
          memory.map((m) => (
            <div key={m.id} className="wx-msg flex items-center gap-3 border-b border-[var(--wx-line)] px-4 py-3 last:border-b-0">
              <span className="shrink-0 text-[15px]">{pick(m.label, lang)}</span>
              <span className="ml-auto min-w-0 truncate text-right text-[15px] text-[var(--wx-sub)]">{m.value}</span>
            </div>
          ))
        ) : (
          <p className="px-4 py-4 text-[14px] leading-relaxed text-[var(--wx-sub)]">{t("memoryEmpty", lang)}</p>
        )}
      </div>

      <p className="px-4 pt-2 text-[12px] leading-relaxed text-[var(--wx-faint)]">{t("memoryHint", lang)}</p>

      {memory.length ? (
        <button
          type="button"
          onClick={clearMemory}
          className="mx-4 mt-3 h-10 rounded-lg bg-white text-[15px] text-[var(--wx-red)] transition-colors duration-150 hover:bg-[#fafafa]"
        >
          {t("memoryClear", lang)}
        </button>
      ) : null}
    </section>
  );
}
