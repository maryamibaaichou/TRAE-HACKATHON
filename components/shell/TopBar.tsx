"use client";

import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Disclaimer } from "@/components/shell/Disclaimer";

export function TopBar() {
  const { lang, setLang } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-ivory/85 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/70">
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center gap-4 px-4 min-[900px]:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group flex min-w-0 items-baseline gap-3 text-left"
          aria-label={t("appName", lang)}
        >
          <span className="seal-stamp size-8 shrink-0 self-center rounded-[3px] text-[15px]">时</span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="text-[9.5px] uppercase tracking-[0.46em] text-gold">TIMEBRIDGE</span>
            <span className="mt-1 font-display text-[22px] tracking-[0.12em] text-ink">时空知己</span>
          </span>
          <span className="hidden truncate border-l border-gold/30 pl-3 font-display text-sm italic text-ink-soft min-[1100px]:inline">
            {t("tagline", lang)}
          </span>
        </button>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden min-[700px]:block">
            <Disclaimer />
          </div>
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </div>
      <div className="border-t border-gold/15 px-4 py-1.5 min-[700px]:hidden">
        <Disclaimer compact />
      </div>
    </header>
  );
}

function LangToggle({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const options: { id: Lang; label: string }[] = [
    { id: "zh", label: "中" },
    { id: "en", label: "EN" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label={t("language", lang)}
      className="flex items-center rounded-full border border-gold/40 bg-paper p-0.5 text-xs"
    >
      {options.map((o) => {
        const active = o.id === lang;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLang(o.id)}
            className={`min-w-9 rounded-full px-2.5 py-1 tracking-[0.12em] transition-colors duration-200 ${
              active ? "bg-jade text-[#f7f2e6]" : "text-ink-soft hover:text-jade"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
