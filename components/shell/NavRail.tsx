"use client";

import { Compass, Feather, MessageCircle, type LucideIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import type { ScreenId } from "@/lib/types";
import { tx } from "@/components/shell/copy";

const ITEMS: { id: ScreenId; key: string; icon: LucideIcon }[] = [
  { id: "discover", key: "navDiscover", icon: Compass },
  { id: "connect", key: "navConnect", icon: MessageCircle },
  { id: "create", key: "navCreate", icon: Feather },
];

/** Desktop: vertical tab rail, active tab in WeChat green. */
export function NavRail() {
  const { lang, screen, setScreen } = useApp();

  return (
    <nav
      aria-label={tx("primaryNav", lang)}
      className="sticky top-20 hidden h-fit w-[84px] shrink-0 flex-col gap-1 rounded-xl bg-white py-2 shadow-[0_1px_0_var(--wx-line)] min-[900px]:mt-6 min-[900px]:flex"
    >
      {ITEMS.map(({ id, key, icon: Icon }) => {
        const active = screen === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setScreen(id)}
            aria-current={active ? "page" : undefined}
            className={`wx-cell mx-2 flex flex-col items-center gap-1 rounded-lg py-3 text-[12.5px] transition-colors duration-150 ${
              active ? "text-[var(--wx-green)]" : "text-[var(--wx-text)]"
            }`}
          >
            <Icon className="size-6" strokeWidth={active ? 2 : 1.6} fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.12 : 0} aria-hidden />
            <span className={active ? "font-semibold" : ""}>{t(key, lang)}</span>
          </button>
        );
      })}
    </nav>
  );
}

/** Mobile (< 900px): WeChat-style bottom tab bar with safe-area padding. */
export function BottomTabs() {
  const { lang, screen, setScreen } = useApp();

  return (
    <nav
      aria-label={tx("primaryNav", lang)}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--wx-line)] bg-[#f7f7f7]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md min-[900px]:hidden"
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
              className={`flex flex-col items-center gap-0.5 pb-1.5 pt-2 text-[11px] ${
                active ? "text-[var(--wx-green)]" : "text-[var(--wx-text)]"
              }`}
            >
              <Icon className="size-6" strokeWidth={active ? 2 : 1.6} fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.12 : 0} aria-hidden />
              <span>{t(key, lang)}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
