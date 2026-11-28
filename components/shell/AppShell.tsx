"use client";

import { useState } from "react";
import { Compass, Info, MessagesSquare, Shapes, X } from "lucide-react";
import type { ScreenId } from "@/lib/types";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { DiscoverScreen } from "@/components/discover/DiscoverScreen";
import { ConnectScreen } from "@/components/connect/ConnectScreen";
import { CreateScreen } from "@/components/create/CreateScreen";

const NAV: { id: ScreenId; icon: typeof Compass; label: string; latin: string }[] = [
  { id: "discover", icon: Compass, label: "navDiscover", latin: "Discover" },
  { id: "connect", icon: MessagesSquare, label: "navConnect", latin: "Connect" },
  { id: "create", icon: Shapes, label: "navCreate", latin: "Create" },
];

function Disclaimer() {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-gold"
      >
        <Info className="size-3.5" strokeWidth={1.5} />
        <span className="hidden sm:inline">{t("fictionalTag", lang)}</span>
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-sm border border-gold/40 bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl text-ink">{t("aboutTitle", lang)}</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="close"
                className="text-muted hover:text-silk"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="gold-rule my-4" />
            <p className="text-[13px] leading-[1.85] text-ink-soft">
              {t("disclaimerLong", lang)}
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-muted">
              {t("footerNote", lang)}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}

export function AppShell() {
  const { lang, setLang, screen, setScreen } = useApp();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-gold/25 bg-ivory/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="seal-stamp size-8 rounded-[3px] text-[15px]">知</span>
            <div className="leading-none">
              <p className="font-display text-[19px] tracking-wide text-ink">
                {t("appName", lang)}
              </p>
              <p className="mt-1 text-[8px] uppercase tracking-[0.42em] text-gold">
                {lang === "zh" ? "TIMEBRIDGE" : "时空知己"}
              </p>
            </div>
          </div>

          <span className="ml-2 hidden border border-gold/30 px-2 py-1 text-[9px] uppercase tracking-[0.16em] text-ink-soft lg:inline-block">
            {t("track", lang)}
          </span>

          <div className="ml-auto flex items-center gap-3">
            <Disclaimer />
            <div className="flex overflow-hidden rounded-sm border border-gold/40 text-[10px]">
              <button
                type="button"
                onClick={() => setLang("zh")}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === "zh" ? "bg-jade text-ivory" : "text-ink-soft hover:text-ink"
                }`}
              >
                中文
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === "en" ? "bg-jade text-ivory" : "text-ink-soft hover:text-ink"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 gap-0 px-0 sm:px-6">
        <aside className="hidden w-[176px] shrink-0 flex-col border-r border-gold/15 py-8 sm:flex">
          <nav className="space-y-1">
            {NAV.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`group relative flex w-full items-center gap-2.5 py-2.5 pl-4 pr-3 text-left transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active ? (
                    <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 bg-gold" />
                  ) : null}
                  <item.icon
                    className={`size-[17px] ${active ? "text-jade" : "text-muted group-hover:text-jade"}`}
                    strokeWidth={1.5}
                  />
                  <span className="flex-1">
                    <span className="block font-display text-[15px]">{t(item.label, lang)}</span>
                    <span className="block text-[8px] uppercase tracking-[0.26em] text-muted/80">
                      {item.latin}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto px-4">
            <div className="h-16 w-[1px] bg-gold/25" />
            <p className="vertical-cn mt-3 text-[10px] leading-none text-muted">
              {t("track", lang)}
            </p>
            <p className="mt-4 text-[9px] leading-relaxed text-muted/80">{t("appLatin", lang)}</p>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 sm:px-7">
          {screen === "discover" ? <DiscoverScreen /> : null}
          {screen === "connect" ? <ConnectScreen /> : null}
          {screen === "create" ? <CreateScreen /> : null}
        </main>
      </div>

      <footer className="mx-auto hidden w-full max-w-[1280px] items-center justify-between px-6 py-5 text-[10px] text-muted sm:flex">
        <span>{t("disclaimerShort", lang)}</span>
        <span>{t("footerNote", lang)}</span>
      </footer>

      {/* mobile nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex border-t border-gold/30 bg-ivory/95 backdrop-blur-md sm:hidden">
        {NAV.map((item) => {
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreen(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 ${
                active ? "text-jade" : "text-muted"
              }`}
            >
              <item.icon className="size-[18px]" strokeWidth={1.6} />
              <span className="text-[10px]">{t(item.label, lang)}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
