"use client";

import { Compass, Feather, MessagesSquare, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import type { ScreenId } from "@/lib/types";
import { tx } from "@/components/shell/copy";

const ITEMS: { id: ScreenId; key: string; icon: LucideIcon }[] = [
  { id: "discover", key: "navDiscover", icon: Compass },
  { id: "connect", key: "navConnect", icon: MessagesSquare },
  { id: "create", key: "navCreate", icon: Feather },
];

/** Desktop: vertical rail beside the content column. */
export function NavRail() {
  const { lang, screen, setScreen } = useApp();

  return (
    <nav
      aria-label={tx("primaryNav", lang)}
      className="sticky top-24 hidden h-fit w-[92px] shrink-0 flex-col gap-1 pt-8 min-[900px]:flex"
    >
      {ITEMS.map(({ id, key, icon: Icon }) => {
        const active = screen === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setScreen(id)}
            aria-current={active ? "page" : undefined}
            className={`tb-nav-item group relative flex flex-col items-center gap-1.5 rounded-sm px-2 py-3.5 transition-colors duration-200 ${
              active ? "text-jade" : "text-muted hover:text-ink"
            }`}
          >
            <span
              aria-hidden
              className={`absolute left-0 top-3 bottom-3 w-px transition-opacity duration-200 ${
                active ? "bg-gold opacity-100" : "opacity-0"
              }`}
            />
            <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden />
            <span className={`font-display text-[15px] tracking-[0.18em] ${active ? "text-jade" : ""}`}>
              {t(key, lang)}
            </span>
          </button>
        );
      })}
      <div className="gold-rule mx-4 my-4" />
      <p className="vertical-cn mx-auto font-display text-[12px] text-gold/80">{t("tagline", lang)}</p>
    </nav>
  );
}

/** Mobile (< 900px): bottom tab bar with safe-area padding. */
export function BottomTabs() {
  const { lang, screen, setScreen } = useApp();

  return (
    <nav
      aria-label={tx("primaryNav", lang)}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-paper/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md min-[900px]:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3">
        {ITEMS.map(({ id, key, icon: Icon }) => {
          const active = screen === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setScreen(id)}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 py-2.5 text-[12px] tracking-[0.14em] transition-colors duration-200 ${
                active ? "text-jade" : "text-muted"
              }`}
            >
              <span
                aria-hidden
                className={`absolute top-0 h-px w-10 bg-gold transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`}
              />
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
              <span className="font-display">{t(key, lang)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
