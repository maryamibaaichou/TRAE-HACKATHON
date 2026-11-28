"use client";

import { AppProvider, useApp } from "@/lib/store";
import { PERSONAS } from "@/lib/personas";
import { t } from "@/lib/i18n";

function Foundation() {
  const { lang, setLang } = useApp();

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.42em] text-gold">
              TimeBridge · {t("appLatin", lang)}
            </p>
            <h1 className="mt-3 font-display text-4xl text-ink sm:text-6xl">
              {t("appName", lang)}
            </h1>
            <p className="mt-3 font-display text-lg text-ink-soft">
              {t("tagline", lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="rounded-sm border border-gold/40 px-3 py-1.5 text-xs tracking-[0.2em] text-ink-soft transition-colors hover:border-gold"
          >
            {lang === "zh" ? "EN" : "中文"}
          </button>
        </div>

        <div className="gold-rule my-10" />

        <p className="max-w-2xl font-display text-xl leading-relaxed text-ink-soft">
          {lang === "zh"
            ? "共享基础已就绪：契约、六位人物、双语气质与设计令牌。三个模块正在并行开工。"
            : "Shared foundation is live: contracts, six personas, bilingual voice and design tokens. Three modules are now in parallel build."}
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {[
            { k: "navDiscover" as const, owner: "D2" },
            { k: "navConnect" as const, owner: "D2" },
            { k: "navCreate" as const, owner: "D3" },
          ].map((item) => (
            <div key={item.k} className="paper-panel rounded-sm p-6">
              <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
                {item.owner}
              </p>
              <h2 className="mt-3 font-display text-2xl">{t(item.k, lang)}</h2>
            </div>
          ))}
        </div>

        <div className="mt-12 flex gap-3">
          {PERSONAS.slice(0, 6).map((p) => (
            <div
              key={p.id}
              className="size-12 overflow-hidden rounded-full border border-gold/40"
              title={p.name[lang]}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.portrait}
                alt={p.name[lang]}
                className="size-full object-cover"
              />
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-muted">{t("disclaimerShort", lang)}</p>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <Foundation />
    </AppProvider>
  );
}
