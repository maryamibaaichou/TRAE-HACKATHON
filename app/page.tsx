"use client";

import { useEffect } from "react";
import { Feather } from "lucide-react";
import { AppProvider, useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { AppShell } from "@/components/shell/AppShell";
import { DiscoverScreen } from "@/components/discover/DiscoverScreen";
import { ConnectScreen } from "@/components/connect/ConnectScreen";

// TODO(D3): replace this placeholder with <CreateScreen /> from
// "@/components/create/CreateScreen" once feat/creative-studio is merged.
function CreatePlaceholder() {
  const { lang } = useApp();
  return (
    <div className="mx-auto w-full max-w-[680px] overflow-hidden bg-white min-[900px]:rounded-xl">
      <div className="flex h-12 items-center justify-center border-b border-[var(--wx-line)]">
        <h1 className="text-[17px] font-semibold">{t("createTitle", lang)}</h1>
      </div>
      <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <Feather className="size-8 text-[var(--wx-green)]" strokeWidth={1.6} aria-hidden />
        <p className="text-[16px] font-medium">
          {t("textTrack", lang)} · {t("weavingTrack", lang)}
        </p>
        <p className="text-[14px] text-[var(--wx-sub)]">{t("createSub", lang)}</p>
      </div>
    </div>
  );
}

function Screens() {
  const { screen } = useApp();
  // Each screen starts at the top (e.g. "talk to them" from deep in the feed).
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen]);
  return (
    <AppShell>
      {/* key: replays the CSS entrance on every screen change */}
      <div key={screen} className="tb-screen">
        {screen === "discover" ? <DiscoverScreen /> : null}
        {screen === "connect" ? <ConnectScreen /> : null}
        {screen === "create" ? <CreatePlaceholder /> : null}
      </div>
    </AppShell>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <Screens />
    </AppProvider>
  );
}
