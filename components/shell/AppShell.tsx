"use client";

import type { ReactNode } from "react";
import { TopBar } from "@/components/shell/TopBar";
import { NavRail, BottomTabs } from "@/components/shell/NavRail";

/** White top bar, left tab rail on desktop, bottom tab bar under 900px (WeChat layout). */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="wx flex min-h-dvh flex-col">
      <TopBar />
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 min-[900px]:gap-6 min-[900px]:px-6">
        <NavRail />
        <main className="min-w-0 flex-1 pb-24 min-[900px]:pb-10 min-[900px]:pt-6">{children}</main>
      </div>
      <BottomTabs />
    </div>
  );
}
