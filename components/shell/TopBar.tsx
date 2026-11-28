"use client";

import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Disclaimer } from "@/components/shell/Disclaimer";

export function TopBar() {
  const { lang, setLang } = useApp();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--wx-line)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center gap-3 px-4 min-[900px]:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex min-w-0 items-center gap-2.5 text-left"
          aria-label={t("appName", lang)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static brand mark */}
          <img src="/brand/logo.png" alt="" width={34} height={34} className="size-[34px] shrink-0" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="text-[17px] font-semibold">时空知己</span>
            <span className="text-[10px] tracking-[0.28em] text-[var(--wx-sub)]">TIMEBRIDGE</span>
          </span>
          <span className="ml-2 hidden truncate border-l border-[var(--wx-line)] pl-3 text-[13px] text-[var(--wx-sub)] min-[1100px]:inline">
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
      <div className="border-t border-[var(--wx-line)] bg-[var(--wx-soft)] px-4 py-1.5 min-[700px]:hidden">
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
      className="flex items-center rounded-full bg-[var(--wx-bg)] p-0.5 text-[13px]"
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
            className={`min-w-10 rounded-full px-3 py-1 font-medium transition-colors duration-150 ${
              active ? "bg-white text-[var(--wx-green)] shadow-sm" : "text-[var(--wx-sub)] hover:text-[var(--wx-text)]"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
