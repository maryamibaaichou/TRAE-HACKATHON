"use client";

import { useEffect } from "react";
import { AppProvider, useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { AppShell } from "@/components/shell/AppShell";
import { DiscoverScreen } from "@/components/discover/DiscoverScreen";
import { ConnectScreen } from "@/components/connect/ConnectScreen";
import { CreateScreen } from "@/components/create/CreateScreen";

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
        {screen === "create" ? <CreateScreen /> : null}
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
