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
        className={`inline-flex max-w-full items-center gap-1.5 text-left text-[var(--wx-sub)] transition-colors duration-150 hover:text-[var(--wx-blue)] ${
          compact ? "text-[11.5px]" : "rounded-full bg-[var(--wx-soft)] px-3 py-1 text-[12px]"
        }`}
      >
        <Info className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
        <span className="truncate">{t("disclaimerShort", lang)}</span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="wx max-w-sm gap-0 rounded-xl bg-white p-0">
          <div className="px-6 pb-4 pt-6 text-center">
            <DialogTitle className="text-[17px] font-semibold text-[var(--wx-text)]">{t("aboutTitle", lang)}</DialogTitle>
            <DialogDescription className="mt-3 text-left text-[15px] leading-[1.7] text-[#4c4c4c]">
              {t("disclaimerLong", lang)}
            </DialogDescription>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-12 border-t border-[var(--wx-line)] text-[16px] font-medium text-[var(--wx-blue)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
          >
            {tx("close", lang)}
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}
