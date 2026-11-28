"use client";

import type { ChatMessage, Lang, Persona } from "@/lib/types";
import { PERSONAS, PERSONA_MAP } from "@/lib/personas";
import { pick, t } from "@/lib/i18n";
import { Avatar, GroupAvatar, MyAvatar } from "@/components/discover/Portrait";
import { FactCardView } from "@/components/discover/FactCard";
import { VoiceBubble, isVoice } from "@/components/connect/VoiceBubble";

/** Every way a speaker may be named in a group line: full names, Latin name, short forms. */
const ALIASES: [string, Persona][] = PERSONAS.flatMap((p) => {
  const names = new Set([p.name.zh, p.name.en, p.latin, p.name.zh.split("·")[0], p.name.en.split(" ")[0], p.name.en.split(" ").at(-1) ?? ""]);
  return [...names].filter((n) => n.length >= 2).map((n) => [n, p] as [string, Persona]);
});
const ALIAS_MAP = new Map(ALIASES);
const LINE_RE = /^\s*([^—–:：\-]{1,28}?)\s*(?:——|—|–|-|:|：)\s*(.+)$/;
const MENTION_RE = new RegExp(`(@(?:${ALIASES.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")}))`, "g");

/** Split a group-room reply ("Name — line" per speaker) into one turn per persona. */
export function splitGroupReply(text: string): { persona: Persona | null; text: string }[] {
  const turns: { persona: Persona | null; text: string }[] = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const m = line.match(LINE_RE);
    const who = m ? ALIAS_MAP.get(m[1].trim()) : undefined;
    if (who && m) turns.push({ persona: who, text: m[2].trim() });
    else if (turns.length) turns[turns.length - 1].text += `\n${line.trim()}`;
    else turns.push({ persona: null, text: line.trim() });
  }
  return turns;
}

/** Plain text with preserved newlines; @mentions highlighted. */
function Text({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <span key={i} className="block min-h-[1em]">
          {line.split(MENTION_RE).map((part, k) =>
            part.startsWith("@") && ALIAS_MAP.has(part.slice(1)) ? (
              <span key={k} className="font-medium text-[var(--wx-blue)]">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </span>
      ))}
    </>
  );
}

function IncomingRow({
  persona,
  lang,
  showName,
  delay = 0,
  children,
}: {
  persona: Persona | null;
  lang: Lang;
  showName: boolean;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <div className="wx-msg flex gap-2.5" style={delay ? { animationDelay: `${delay}ms` } : undefined}>
      {persona ? <Avatar persona={persona} lang={lang} size={40} /> : <GroupAvatar personas={PERSONAS} lang={lang} size={40} />}
      <div className="flex min-w-0 max-w-[76%] flex-col items-start min-[600px]:max-w-[68%]">
        {showName && persona ? (
          <p className="mb-1 text-[12.5px] text-[var(--wx-sub)]">
            {pick(persona.name, lang)}
            {persona.id === "artisan" ? <span className="ml-1.5 text-[var(--wx-amber)]">{t("fictionalTag", lang)}</span> : null}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

/** WeChat bubbles: incoming white on the left, outgoing green on the right, avatars beside.
 *  In the group room each speaker gets their own bubble, appearing one after another. */
export function MessageBubble({ msg, lang, showName }: { msg: ChatMessage; lang: Lang; showName: boolean }) {
  if (msg.role === "user") {
    return (
      <div className="wx-msg flex justify-end gap-2.5">
        <div className="wx-bubble out max-w-[72%] min-[600px]:max-w-[64%]">
          <Text text={msg.text} />
        </div>
        <MyAvatar size={40} alt={t("you", lang)} />
      </div>
    );
  }

  const card = msg.contextCard ? (
    <FactCardView
      title={msg.contextCard.title}
      body={msg.contextCard.body}
      year={msg.contextCard.year}
      sourceNote={msg.contextCard.sourceNote}
      lang={lang}
      className="mt-2 w-full max-w-[420px] bg-white"
    />
  ) : null;
  const gloss = msg.translation ? (
    <p className="mt-1.5 border-t border-[var(--wx-line)] pt-1.5 text-[13.5px] text-[var(--wx-sub)]">{msg.translation}</p>
  ) : null;

  // Group room reply: one bubble per speaker, staggered like real messages arriving.
  const persona = msg.personaId ? PERSONA_MAP[msg.personaId] : null;
  const turns = persona ? [] : splitGroupReply(msg.text);
  if (!persona && turns.some((x) => x.persona)) {
    return (
      <div className="flex flex-col gap-4">
        {turns.map((turn, i) => (
          <IncomingRow key={i} persona={turn.persona} lang={lang} showName delay={i * 650}>
            {turn.persona && isVoice(`${msg.id}-${i}`) ? (
              <VoiceBubble text={turn.text} personaId={turn.persona.id} lang={lang} />
            ) : (
              <div className="wx-bubble in max-w-full">
                <Text text={turn.text} />
                {i === turns.length - 1 ? gloss : null}
              </div>
            )}
            {i === turns.length - 1 ? card : null}
          </IncomingRow>
        ))}
      </div>
    );
  }

  return (
    <IncomingRow persona={persona} lang={lang} showName={showName}>
      {persona && isVoice(msg.id) ? (
        <VoiceBubble text={msg.text} personaId={persona.id} lang={lang} />
      ) : (
        <div className="wx-bubble in max-w-full">
          <Text text={msg.text} />
          {gloss}
        </div>
      )}
      {card}
    </IncomingRow>
  );
}
