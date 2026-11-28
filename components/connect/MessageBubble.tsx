"use client";

import type { ChatMessage, Lang } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { Avatar, GroupAvatar } from "@/components/discover/Portrait";
import { FactCardView } from "@/components/discover/FactCard";

/** All persona names in both languages, used to highlight "Name — line" in the group room. */
const SPEAKERS = new Set(PERSONAS.flatMap((p) => [p.name.zh, p.name.en, p.latin]));
const LINE_RE = /^\s*([^—–:：\-]{1,28}?)\s*(?:——|—|–|-|:|：)\s*(.+)$/;

function Lines({ text, lang }: { text: string; lang: Lang }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        const m = line.match(LINE_RE);
        if (m && SPEAKERS.has(m[1].trim())) {
          return (
            <span key={i} className="block">
              <b className="font-semibold text-[var(--wx-blue)]">{m[1].trim()}</b>
              {lang === "zh" ? "：" : ": "}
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

/** WeChat bubbles: incoming white on the left, outgoing green on the right, avatars beside. */
export function MessageBubble({ msg, lang, showName }: { msg: ChatMessage; lang: Lang; showName: boolean }) {
  if (msg.role === "user") {
    return (
      <div className="wx-msg flex justify-end gap-2.5">
        <div className="wx-bubble out max-w-[72%] min-[600px]:max-w-[64%]">
          <Lines text={msg.text} lang={lang} />
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-[6px] bg-[var(--wx-green)] text-[15px] font-semibold text-white" aria-hidden>
          {t("you", lang).slice(0, 1)}
        </span>
      </div>
    );
  }

  const persona = msg.personaId ? PERSONA_MAP[msg.personaId] : null;
  return (
    <div className="wx-msg flex gap-2.5">
      {persona ? <Avatar persona={persona} lang={lang} size={40} /> : <GroupAvatar personas={PERSONAS} lang={lang} size={40} />}
      <div className="flex min-w-0 max-w-[76%] flex-col items-start min-[600px]:max-w-[68%]">
        {showName && persona ? <p className="mb-1 text-[12.5px] text-[var(--wx-sub)]">{pick(persona.name, lang)}</p> : null}
        <div className="wx-bubble in max-w-full">
          <Lines text={msg.text} lang={lang} />
          {msg.translation ? (
            <p className="mt-1.5 border-t border-[var(--wx-line)] pt-1.5 text-[13.5px] text-[var(--wx-sub)]">{msg.translation}</p>
          ) : null}
        </div>
        {msg.contextCard ? (
          <FactCardView
            title={msg.contextCard.title}
            body={msg.contextCard.body}
            year={msg.contextCard.year}
            sourceNote={msg.contextCard.sourceNote}
            lang={lang}
            className="mt-2 w-full max-w-[420px] bg-white"
          />
        ) : null}
      </div>
    </div>
  );
}
