/* eslint-disable @next/next/no-img-element -- static portrait plates from /public */
"use client";

import { ArrowRight, Feather } from "lucide-react";
import type { Persona } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { FactCard } from "@/components/discover/FactCard";
import { tx } from "@/components/shell/copy";

/** Persona detail: large portrait, bio, traits as seal chips, facts, starters. */
export function PersonaSheet({ persona, onClose }: { persona: Persona | null; onClose: () => void }) {
  const { lang, openConversation, send, setScreen } = useApp();

  const startWith = (line: string) => {
    if (!persona) return;
    openConversation(persona.id);
    onClose();
    void send(persona.id, line);
  };

  return (
    <Sheet open={Boolean(persona)} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="right" className="w-full gap-0 overflow-y-auto bg-paper p-0 data-[side=right]:sm:max-w-[520px]">
        {persona ? (
          <div className="pb-10">
            <div className="relative aspect-[5/4] w-full overflow-hidden bg-ivory-deep">
              <img
                src={persona.portrait}
                alt={pick(persona.name, lang)}
                className="size-full object-cover object-[50%_22%] [filter:sepia(0.14)_saturate(0.95)]"
              />
              <div className="pointer-events-none absolute inset-3 border border-gold/50" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-paper via-paper/40 to-transparent" aria-hidden />
              <span className="seal-stamp absolute left-6 top-6 size-10 rounded-[3px] text-xl" aria-hidden>
                {persona.seal}
              </span>
            </div>

            <div className="-mt-14 relative px-7">
              <p className="text-[10.5px] uppercase tracking-[0.36em] text-gold">{persona.latin}</p>
              <SheetTitle className="mt-1 font-display text-[34px] font-medium leading-tight text-ink">
                {pick(persona.name, lang)}
              </SheetTitle>
              <p className="mt-1 font-display text-[15px] italic text-ink-soft">{pick(persona.title, lang)}</p>
              <p className="mt-2 text-[12.5px] text-muted">
                {pick(persona.era, lang)} · {pick(persona.origin, lang)}
              </p>
              {persona.id === "artisan" ? (
                <p className="mt-3 rounded-sm border border-silk/30 bg-silk/5 px-3 py-2 text-[12.5px] text-silk">
                  {t("fictionalTag", lang)} · {t("personaFictionalNote", lang)}
                </p>
              ) : null}

              <div className="gold-rule my-5" />
              <SheetDescription className="font-display text-[16px] leading-[1.85] text-ink">
                {pick(persona.bio, lang)}
              </SheetDescription>

              <h3 className="mt-6 text-[11px] uppercase tracking-[0.3em] text-gold">{tx("traits", lang)}</h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {persona.traits.map((tr, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 rounded-[2px] border border-silk/35 bg-paper px-2 py-1 text-[13px] text-ink">
                    <span className="size-1.5 rounded-full bg-silk" aria-hidden />
                    {pick(tr, lang)}
                  </span>
                ))}
              </div>

              <h3 className="mt-7 text-[11px] uppercase tracking-[0.3em] text-gold">{t("starters", lang)}</h3>
              <div className="mt-2.5 flex flex-col gap-2">
                {persona.starters.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => startWith(pick(s, lang))}
                    className="group flex items-center justify-between gap-3 rounded-sm border border-gold/30 bg-ivory/60 px-3.5 py-2.5 text-left font-display text-[15px] text-ink transition-colors duration-200 hover:border-jade hover:text-jade"
                  >
                    {pick(s, lang)}
                    <ArrowRight className="size-4 shrink-0 text-gold transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden />
                  </button>
                ))}
              </div>

              <h3 className="mt-7 text-[11px] uppercase tracking-[0.3em] text-gold">{tx("factsHeading", lang)}</h3>
              <div className="mt-2.5 flex flex-col gap-3">
                {persona.facts.map((f) => (
                  <FactCard key={f.id} fact={f} lang={lang} />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    openConversation(persona.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-sm bg-jade px-4 py-2.5 font-display text-[15px] text-[#f7f2e6] transition-colors duration-200 hover:bg-jade-deep"
                >
                  {t("openChat", lang)}
                  <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScreen("create");
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/60 px-4 py-2.5 font-display text-[15px] text-ink transition-colors duration-200 hover:border-jade hover:text-jade"
                >
                  <Feather className="size-4" strokeWidth={1.5} aria-hidden />
                  {t("openStudio", lang)}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
