"use client";

import type { ChatMessage, Lang } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { Avatar } from "@/components/discover/Portrait";
import { FactCardView } from "@/components/discover/FactCard";

/** All persona names in both languages, used to bold "Name — line" in the group room. */
const SPEAKERS = new Set(PERSONAS.flatMap((p) => [p.name.zh, p.name.en, p.latin]));
const LINE_RE = /^\s*([^—–:：\-]{1,28}?)\s*(?:——|—|–|-|:|：)\s*(.+)$/;

function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        const m = line.match(LINE_RE);
        if (m && SPEAKERS.has(m[1].trim())) {
          return (
            <span key={i} className="block">
              <b className="font-display font-semibold text-jade">{m[1].trim()}</b>
              <span className="mx-1.5 text-gold">—</span>
              {m[2]}
            </span>
          );
        }
        return (
          <span key={i} className="block min-h-[1em]">
            {line}
          </span>
        );
      })}
    </>
  );
}

export function MessageBubble({ msg, lang }: { msg: ChatMessage; lang: Lang }) {
  if (msg.role === "user") {
    return (
      <div className="tb-msg flex justify-end">
        <div className="max-w-[82%] rounded-[14px] rounded-br-[3px] bg-jade px-4 py-2.5 text-[15px] leading-[1.7] text-[#f7f2e6] shadow-[0_8px_20px_-14px_rgba(19,48,41,0.8)]">
          <Lines text={msg.text} />
        </div>
      </div>
    );
  }

  const persona = msg.personaId ? PERSONA_MAP[msg.personaId] : null;
  return (
    <div className="tb-msg flex gap-3">
      {persona ? (
        <Avatar persona={persona} lang={lang} size={36} className="mt-5" />
      ) : (
        <span className="seal-stamp mt-5 size-9 shrink-0 rounded-full text-[15px]" aria-hidden>
          会
        </span>
      )}
      <div className="min-w-0 max-w-[86%] flex-1">
        <p className="mb-1 text-[12px] text-muted">
          {persona ? <span className="font-display text-[13.5px] text-ink">{pick(persona.name, lang)}</span> : null}
          {persona?.id === "artisan" ? <span className="ml-2 text-silk">{t("fictionalTag", lang)}</span> : null}
        </p>
        <div className="w-fit max-w-full rounded-[14px] rounded-tl-[3px] border border-gold/25 bg-paper px-4 py-2.5 font-display text-[15.5px] leading-[1.8] text-ink shadow-[0_10px_24px_-20px_rgba(30,27,22,0.6)]">
          <Lines text={msg.text} />
          {msg.translation ? (
            <p className="mt-2 border-t border-gold/25 pt-2 font-sans text-[13px] italic leading-relaxed text-ink-soft">
              {msg.translation}
            </p>
          ) : null}
        </div>
        {msg.contextCard ? (
          <FactCardView
            title={msg.contextCard.title}
            body={msg.contextCard.body}
            year={msg.contextCard.year}
            sourceNote={msg.contextCard.sourceNote}
            lang={lang}
            className="mt-2.5 max-w-[520px]"
          />
        ) : null}
      </div>
    </div>
  );
}
