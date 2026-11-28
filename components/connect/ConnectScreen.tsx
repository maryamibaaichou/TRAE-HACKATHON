"use client";

import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { ConversationRail } from "@/components/connect/ConversationRail";
import { ChatThread } from "@/components/connect/ChatThread";
import { MemoryPanel } from "@/components/connect/MemoryPanel";

/** WeChat desktop layout: chat list | chat window | memory. */
export function ConnectScreen() {
  const { lang, activeTarget } = useApp();

  return (
    <div className="overflow-hidden bg-white min-[900px]:rounded-xl min-[900px]:shadow-[0_1px_0_var(--wx-line)]">
      <div className="grid grid-cols-[minmax(0,1fr)] min-[900px]:h-[calc(100dvh-112px)] min-[900px]:min-h-[560px] min-[900px]:grid-cols-[280px_minmax(0,1fr)] min-[1280px]:grid-cols-[280px_minmax(0,1fr)_260px]">
        <aside className="min-w-0 border-b border-[var(--wx-line)] min-[900px]:flex min-[900px]:flex-col min-[900px]:border-b-0 min-[900px]:border-r">
          <div className="hidden h-14 shrink-0 items-center border-b border-[var(--wx-line)] px-4 min-[900px]:flex">
            <h1 className="text-[17px] font-semibold">{t("connectTitle", lang)}</h1>
          </div>
          <div className="min-[900px]:min-h-0 min-[900px]:flex-1 min-[900px]:overflow-y-auto">
            <ConversationRail />
          </div>
        </aside>

        <div className="flex h-[calc(100dvh-250px)] min-h-[420px] min-w-0 flex-col min-[900px]:h-auto min-[900px]:min-h-0">
          {/* key: remount per conversation so the draft and scroll reset */}
          <ChatThread key={activeTarget} target={activeTarget} />
        </div>

        <aside className="hidden border-l border-[var(--wx-line)] bg-[var(--wx-soft)] min-[1280px]:block min-[1280px]:overflow-y-auto">
          <MemoryPanel />
        </aside>
      </div>

      {/* memory below the chat when there is no room for a third column */}
      <div className="border-t border-[var(--wx-line)] bg-[var(--wx-soft)] pb-4 min-[1280px]:hidden">
        <MemoryPanel />
      </div>
    </div>
  );
}
