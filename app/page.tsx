"use client";

import { AppProvider } from "@/lib/store";
import { AppShell } from "@/components/shell/AppShell";

export default function Page() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
