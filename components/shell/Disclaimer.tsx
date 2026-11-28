"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useApp } from "@/lib/store";
import { t } from "@/lib/i18n";
import { tx } from "@/components/shell/copy";

/** Short fictional-history notice; opens the full statement in a dialog. */
export function Disclaimer({ compact = false }: { compact?: boolean }) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group inline-flex max-w-full items-center gap-1.5 text-left text-ink-soft transition-colors duration-200 hover:text-jade ${
          compact ? "text-[11px]" : "rounded-full border border-gold/30 bg-paper/70 px-3 py-1 text-[11.5px]"
        }`}
      >
        <Info className="size-3.5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
        <span className="truncate">{t("disclaimerShort", lang)}</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="paper-panel max-w-md rounded-sm p-7">
          <p className="text-[10px] uppercase tracking-[0.36em] text-gold">TIMEBRIDGE · 时空知己</p>
          <DialogTitle className="mt-1 font-display text-2xl text-ink">{t("aboutTitle", lang)}</DialogTitle>
          <div className="gold-rule my-3" />
          <DialogDescription className="font-display text-[15.5px] leading-[1.85] text-ink-soft">
            {t("disclaimerLong", lang)}
          </DialogDescription>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 self-end rounded-sm border border-gold/50 px-4 py-1.5 text-sm text-jade transition-colors duration-200 hover:bg-jade hover:text-[#f7f2e6]"
          >
            {tx("close", lang)}
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}
