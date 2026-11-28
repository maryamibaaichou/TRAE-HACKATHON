"use client";

import { useMemo, useState } from "react";
import type { Lang, Persona } from "@/lib/types";
import { pick } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import {
  ADA_BUGS,
  ADA_FINALE,
  ADA_LEVELS,
  ADA_PALETTES,
  ADA_PATTERNS,
  cardFromRows,
  diffRows,
  flipHole,
  sameCard,
  type Card,
} from "@/lib/workshops/ada";
import {
  STUDIO_COPY,
  cardClass,
  eyebrowClass,
  factCardClass,
  ghostButton,
  nameClass,
  primaryButton,
} from "./ui";

function Cloth({ card, warp, weft }: { card: Card; warp: string; weft: string }) {
  return (
    <svg
      viewBox={`0 0 ${card[0].length} ${card.length}`}
      shapeRendering="crispEdges"
      className="w-full rounded-md border border-[#E5E5E5] bg-white"
      role="img"
      aria-label="woven cloth"
    >
      {card.map((row, r) =>
        row.map((value, c) => (
          <rect
            key={`${r}-${c}`}
            x={c}
            y={r}
            width={1}
            height={1}
            fill={value ? warp : weft}
          />
        )),
      )}
    </svg>
  );
}

function PunchGrid({
  card,
  onFlip,
}: {
  card: Card;
  onFlip?: (r: number, c: number) => void;
}) {
  return (
    <div className="grid grid-cols-8 gap-[3px]">
      {card.map((row, r) =>
        row.map((value, c) => {
          const className = `aspect-square rounded-[2px] border transition-colors ${
            value
              ? "border-[#07C160] bg-[#07C160]"
              : "border-[#E5E5E5] bg-white"
          }`;
          // Read-only grids (candidate cards) must not nest buttons inside the
          // outer selectable card button, so they render plain spans.
          return onFlip ? (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => onFlip(r, c)}
              aria-label={`${r + 1},${c + 1}`}
              aria-pressed={value === 1}
              className={`${className} hover:border-[#07C160]`}
            />
          ) : (
            <span key={`${r}-${c}`} aria-hidden className={className} />
          );
        }),
      )}
    </div>
  );
}

/**
 * Ada's workshop: three tiny puzzles about instructions, data and debugging.
 * No typing, no sliders — pick a card, change the thread, fix the wrong holes.
 */
export function AdaWorkshop({ persona, lang }: { persona: Persona; lang: Lang }) {
  const { openConversation, send } = useApp();
  const targetCard = useMemo(() => cardFromRows(ADA_PATTERNS.diamond), []);
  const candidates = useMemo(
    () => (["cross", "checker", "diamond"] as const).map((id) => cardFromRows(ADA_PATTERNS[id])),
    [],
  );
  const [level, setLevel] = useState(0);
  const [playerCard, setPlayerCard] = useState<Card>(() => candidates[0]);
  const [paletteId, setPaletteId] = useState<string>("cinnabar");
  const [finished, setFinished] = useState(false);

  const palette = ADA_PALETTES.find((item) => item.id === paletteId) ?? ADA_PALETTES[0];
  const targetPalette = ADA_PALETTES[0];
  const patternMatch = sameCard(playerCard, targetCard);
  const paletteMatch = palette.id === targetPalette.id;
  const complete = level === 1 ? patternMatch && paletteMatch : patternMatch;
  const differingRows = diffRows(playerCard, targetCard);
  const content = ADA_LEVELS[level];

  function next() {
    if (level === 0) {
      setPlayerCard(targetCard);
      setLevel(1);
    } else if (level === 1) {
      setPlayerCard(
        ADA_BUGS.reduce((card, [r, c]) => flipHole(card, r, c), targetCard),
      );
      setLevel(2);
    } else {
      setFinished(true);
    }
  }

  function restart() {
    setLevel(0);
    setPlayerCard(candidates[0]);
    setPaletteId("cinnabar");
    setFinished(false);
  }

  return (
    <div className={`${cardClass} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={`text-[14px] font-semibold ${nameClass}`}>
          {pick(persona.name, lang)}
        </p>
        <div className="flex items-center gap-1.5" aria-hidden>
          {ADA_LEVELS.map((item, index) => (
            <span
              key={item.title.en}
              className={`h-1 w-8 rounded-full ${
                finished || index < level
                  ? "bg-[#07C160]"
                  : index === level
                    ? "bg-[#576B95]"
                    : "bg-[#E5E5E5]"
              }`}
            />
          ))}
        </div>
      </div>

      {finished ? (
        <div className="mt-4">
          <p className="text-[17px] leading-relaxed text-[#191919]">
            {ADA_FINALE.quote[lang]}
          </p>
          <a className="mt-2 block text-[12px] text-[#576B95] underline" href="https://en.wikisource.org/wiki/Scientific_Memoirs/3/Sketch_of_the_Analytical_Engine_invented_by_Charles_Babbage,_Esq./Notes_by_the_Translator" target="_blank" rel="noreferrer">{ADA_FINALE.source[lang]}</a>
          <div className={`${factCardClass} mt-4 p-4`}>
            <p className={eyebrowClass}>{STUDIO_COPY.historyNote[lang]}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[#3d3d3d]">
              {ADA_FINALE.takeaway[lang]}
            </p>
          </div>
          <p className="mt-4 text-[14px] leading-relaxed">{lang === "zh" ? "改变卡片与改变丝线，会以怎样不同的方式改变布面？这个类比有什么局限？" : "How does changing the card differ from changing the thread, and where does this analogy stop working?"}</p>
          <button type="button" className={`${primaryButton} mt-3`} onClick={() => {
            openConversation(persona.id);
            void send(persona.id, lang === "zh" ? "我完成了卡片选择、换丝线与纠错三关。请帮我比较指令与材料的作用，并指出织机与计算机类比的一个局限。" : "I completed the card selection, thread change and debugging puzzles. Help me compare instructions with materials, and explain one limit of the loom/computer analogy.");
          }}>{STUDIO_COPY.discussChoices[lang]}</button>
          <button type="button" onClick={restart} className={`${ghostButton} mt-4`}>
            {STUDIO_COPY.restart[lang]}
          </button>
        </div>
      ) : (
        <>
          <p className={`mt-3 ${eyebrowClass}`}>{content.title[lang]}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#3d3d3d]">
            {content.instruction[lang]}
          </p>

          <div className="mt-4 grid gap-5 min-[900px]:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              <figure>
                <figcaption className={eyebrowClass}>{STUDIO_COPY.target[lang]}</figcaption>
                <div className="mt-2">
                  <Cloth card={targetCard} warp={targetPalette.warp} weft={targetPalette.weft} />
                </div>
              </figure>
              <figure>
                <figcaption className={eyebrowClass}>{STUDIO_COPY.yourMachine[lang]}</figcaption>
                <div className="mt-2">
                  <Cloth card={playerCard} warp={palette.warp} weft={palette.weft} />
                </div>
              </figure>
            </div>

            <div>
              {level === 0 ? (
                <>
                  <p className={eyebrowClass}>{STUDIO_COPY.pickCard[lang]}</p>
                  <div className="mt-2 grid grid-cols-3 gap-3">
                    {candidates.map((card, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setPlayerCard(card)}
                        aria-label={lang === "zh" ? `选择卡片 ${index + 1}` : `Choose card ${index + 1}`}
                        aria-pressed={playerCard === card}
                        className={`rounded-md border p-2 transition-colors ${
                          playerCard === card
                            ? "border-[#07C160] bg-[#07C160]/5"
                            : "border-[#E5E5E5] bg-white hover:border-[#07C160]"
                        }`}
                      >
                        <PunchGrid card={card} />
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {level === 1 ? (
                <>
                  <p className={eyebrowClass}>{STUDIO_COPY.pickThread[lang]}</p>
                  <div className="mt-2 space-y-2">
                    {ADA_PALETTES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPaletteId(item.id)}
                        className={`flex w-full items-center gap-3 rounded-md border px-3 py-2 text-left transition-colors ${
                          palette.id === item.id
                            ? "border-[#07C160] bg-[#07C160]/5"
                            : "border-[#E5E5E5] bg-white hover:border-[#07C160]"
                        }`}
                      >
                        <span className="flex" aria-hidden>
                          <span className="size-4 rounded-l" style={{ background: item.warp }} />
                          <span className="size-4 rounded-r" style={{ background: item.weft }} />
                        </span>
                        <span className="text-[13px] text-[#191919]">{item.name[lang]}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : null}

              {level === 2 ? (
                <>
                  <p className={eyebrowClass}>{STUDIO_COPY.yourMachine[lang]}</p>
                  <div className="mt-2 max-w-72">
                    <PunchGrid
                      card={playerCard}
                      onFlip={(r, c) => setPlayerCard((card) => flipHole(card, r, c))}
                    />
                  </div>
                </>
              ) : null}

              <div className="mt-4 min-h-12">
                {complete ? (
                  <div>
                    <p className="text-[14px] font-medium text-[#07C160]">
                      {content.success[lang]}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#3d3d3d]">
                      {content.concept[lang]}
                    </p>
                    <button type="button" onClick={next} className={`${primaryButton} mt-3 w-full`}>
                      {level === ADA_LEVELS.length - 1
                        ? STUDIO_COPY.seeEnding[lang]
                        : STUDIO_COPY.nextLevel[lang]}
                    </button>
                  </div>
                ) : (
                  <p className="text-[13px] text-[#888888]">
                    {!patternMatch
                      ? lang === "zh"
                        ? `第 ${differingRows.join("、")} 行还不一样。`
                        : `Rows ${differingRows.join(", ")} still differ.`
                      : lang === "zh"
                        ? "纹样已经对了，只差丝色。"
                        : "The pattern is right; only the thread differs."}
                  </p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
