/* eslint-disable @next/next/no-img-element -- static portrait plates from /public */
"use client";

import type { ReactNode } from "react";
import { ChevronRight, Feather, MessageCircle } from "lucide-react";
import type { Persona } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { FactCard } from "@/components/discover/FactCard";
import { Avatar } from "@/components/discover/Portrait";
import { tx } from "@/components/shell/copy";

/** WeChat-style profile page: cover, avatar, name, actions, then grouped cells. */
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
      <SheetContent side="right" className="wx w-full gap-0 overflow-y-auto border-l-0 bg-[var(--wx-soft)] p-0 data-[side=right]:sm:max-w-[460px]">
        {persona ? (
          <div className="pb-8">
            <div className="bg-white">
              <div className="relative h-[200px] overflow-hidden bg-[var(--wx-bg)]">
                <img src="/moments/cover.jpg" alt="" aria-hidden className="size-full object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/35" aria-hidden />
              </div>
              <div className="relative flex items-end gap-3 px-5">
                <span className="-mt-10 rounded-[10px] border-[3px] border-white bg-white shadow-sm">
                  <Avatar persona={persona} lang={lang} size={76} className="rounded-[8px]" />
                </span>
                <div className="min-w-0 pb-1">
                  <SheetTitle className="flex items-center gap-2 text-[22px] font-semibold leading-tight text-[var(--wx-text)]">
                    {pick(persona.name, lang)}
                    {persona.id === "artisan" ? (
                      <span className="rounded-[3px] bg-[#fdf1e0] px-1.5 py-px text-[11px] font-normal text-[var(--wx-amber)]">
                        {t("fictionalTag", lang)}
                      </span>
                    ) : null}
                  </SheetTitle>
                  <p className="truncate text-[13px] text-[var(--wx-sub)]">{persona.latin}</p>
                </div>
              </div>
              <div className="px-5 pb-4 pt-3 text-[13.5px] leading-relaxed text-[var(--wx-sub)]">
                <p>{pick(persona.title, lang)}</p>
                <p>
                  {pick(persona.era, lang)} · {pick(persona.origin, lang)}
                </p>
                {persona.id === "artisan" ? <p className="mt-1 text-[var(--wx-amber)]">{t("personaFictionalNote", lang)}</p> : null}
              </div>
              <div className="grid grid-cols-2 gap-3 px-5 pb-5">
                <button
                  type="button"
                  onClick={() => {
                    openConversation(persona.id);
                    onClose();
                  }}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[var(--wx-green)] text-[15.5px] font-medium text-white transition-opacity duration-150 hover:opacity-90"
                >
                  <MessageCircle className="size-4.5" strokeWidth={2} aria-hidden />
                  {t("openChat", lang)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScreen("create");
                    onClose();
                  }}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[var(--wx-line)] bg-white text-[15.5px] font-medium text-[var(--wx-text)] transition-colors duration-150 hover:bg-[var(--wx-soft)]"
                >
                  <Feather className="size-4.5" strokeWidth={1.8} aria-hidden />
                  {t("openStudio", lang)}
                </button>
              </div>
            </div>

            <Group title={tx("aboutHeading", lang)}>
              <SheetDescription className="px-5 py-3.5 text-[15px] leading-[1.7] text-[var(--wx-text)]">
                {pick(persona.bio, lang)}
              </SheetDescription>
              <div className="flex flex-wrap gap-2 px-5 pb-4">
                {persona.traits.map((tr, i) => (
                  <span key={i} className="rounded-full bg-[var(--wx-soft)] px-2.5 py-1 text-[13px] text-[#4c4c4c]">
                    {pick(tr, lang)}
                  </span>
                ))}
              </div>
            </Group>

            <Group title={t("starters", lang)}>
              {persona.starters.map((s, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => startWith(pick(s, lang))}
                  className="wx-cell flex w-full items-center gap-3 border-b border-[var(--wx-line)] px-5 py-3.5 text-left text-[15.5px] last:border-b-0"
                >
                  <span className="min-w-0 flex-1">{pick(s, lang)}</span>
                  <ChevronRight className="size-4 shrink-0 text-[var(--wx-faint)]" aria-hidden />
                </button>
              ))}
            </Group>

            <Group title={tx("factsHeading", lang)}>
              <div className="flex flex-col gap-2.5 px-5 py-4">
                {persona.facts.map((f) => (
                  <FactCard key={f.id} fact={f} lang={lang} />
                ))}
              </div>
            </Group>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-2.5">
      <h3 className="px-5 pb-1.5 pt-2 text-[13px] font-normal text-[var(--wx-sub)]">{title}</h3>
      <div className="bg-white">{children}</div>
    </section>
  );
}
