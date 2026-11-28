"use client";

import type { ReactNode } from "react";
import { TopBar } from "@/components/shell/TopBar";
import { NavRail, BottomTabs } from "@/components/shell/NavRail";

/** Fixed top bar, left nav rail on desktop, bottom tab bar under 900px. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="tb-shell flex min-h-dvh flex-col">
      <TopBar />
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 gap-0 min-[900px]:gap-8 min-[900px]:px-6">
        <NavRail />
        <main className="min-w-0 flex-1 px-4 pb-28 pt-6 min-[900px]:px-0 min-[900px]:pb-12 min-[900px]:pt-8">
          {children}
        </main>
      </div>
      <BottomTabs />
    </div>
  );
}
