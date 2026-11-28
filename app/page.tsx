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
    <div>
      <p className="text-[11px] uppercase tracking-[0.42em] text-gold">TIMEBRIDGE</p>
      <h1 className="mt-2 font-display text-[40px] leading-none text-ink min-[600px]:text-[46px]">{t("createTitle", lang)}</h1>
      <p className="mt-3 max-w-2xl font-display text-[16px] leading-relaxed text-ink-soft">{t("createSub", lang)}</p>
      <div className="paper-panel mt-8 flex flex-col items-center gap-3 rounded-sm px-6 py-16 text-center">
        <Feather className="size-7 text-gold" strokeWidth={1.5} aria-hidden />
        <p className="font-display text-[18px] text-ink">
          {t("textTrack", lang)} · {t("weavingTrack", lang)}
        </p>
        <p className="text-[13px] text-muted">{t("loading", lang)}…</p>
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
