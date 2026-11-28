"use client";

import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { ConversationRail } from "@/components/connect/ConversationRail";
import { ChatThread } from "@/components/connect/ChatThread";
import { MemoryPanel } from "@/components/connect/MemoryPanel";

export function ConnectScreen() {
  const { lang, activeTarget } = useApp();

  return (
    <div className="tb-connect">
      <header>
        <p className="text-[11px] uppercase tracking-[0.42em] text-gold">TIMEBRIDGE · {t("conversations", lang)}</p>
        <h1 className="mt-2 font-display text-[40px] leading-none text-ink min-[600px]:text-[46px]">{t("connectTitle", lang)}</h1>
        <p className="mt-3 max-w-2xl font-display text-[16px] leading-relaxed text-ink-soft">{t("connectSub", lang)}</p>
      </header>

      <div className="tb-letter paper-panel mt-7 grid grid-cols-[minmax(0,1fr)] rounded-sm min-[900px]:h-[calc(100dvh-230px)] min-[900px]:min-h-[560px] min-[900px]:grid-cols-[290px_minmax(0,1fr)] min-[1280px]:grid-cols-[290px_minmax(0,1fr)_270px]">
        <aside className="min-w-0 border-b border-gold/25 p-2.5 min-[900px]:overflow-y-auto min-[900px]:border-b-0 min-[900px]:border-r min-[900px]:py-4">
          <ConversationRail />
        </aside>

        <div className="flex h-[72dvh] min-h-[460px] min-w-0 flex-col min-[900px]:h-auto min-[900px]:min-h-0">
          {/* key: remount per conversation so the draft and scroll reset */}
          <ChatThread key={activeTarget} target={activeTarget} />
        </div>

        <aside className="hidden border-l border-gold/25 p-5 min-[1280px]:block min-[1280px]:overflow-y-auto">
          <MemoryPanel />
        </aside>
      </div>

      {/* Memory below the thread when there is no room for a third column. */}
      <div className="paper-panel mt-5 rounded-sm p-5 min-[1280px]:hidden">
        <MemoryPanel />
      </div>
    </div>
  );
}
