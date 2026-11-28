"use client";

import { useMemo, useState } from "react";
import type { Lang, Persona } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import { generatePattern } from "@/lib/weaving";
import {
  AJIN_FINALE,
  AJIN_PALETTES,
  COMMISSIONS,
  commissionStatus,
  type AjinMotif,
} from "@/lib/workshops/ajin";
import {
  STUDIO_COPY,
  cardClass,
  eyebrowClass,
  factCardClass,
  ghostButton,
  nameClass,
  primaryButton,
} from "./ui";

const MOTIF_LABEL: Record<AjinMotif, string> = {
  cloud: "motifCloud",
  lozenge: "motifLozenge",
  bird: "motifBird",
  wave: "motifWave",
  star: "motifStar",
};

const MOTIFS = Object.keys(MOTIF_LABEL) as AjinMotif[];

/**
 * A-Jin's workshop: three customers, three commissions.
 * Choose motif and colour, watch the brocade appear, ask her to judge it,
 * deliver. No sliders, no typing — the craft is in listening to the customer.
 */
export function AjinWorkshop({ persona, lang }: { persona: Persona; lang: Lang }) {
  const { openConversation, send } = useApp();
  const [index, setIndex] = useState(0);
  const [motif, setMotif] = useState<AjinMotif>("wave");
  const [paletteId, setPaletteId] = useState("ink");
  const [phase, setPhase] = useState<"choose" | "judged" | "delivered">("choose");
  const [delivered, setDelivered] = useState<
    Array<{ id: string; motif: AjinMotif; paletteId: string }>
  >([]);

  const finished = index >= COMMISSIONS.length;
  const commission = COMMISSIONS[Math.min(index, COMMISSIONS.length - 1)];
  const palette = AJIN_PALETTES.find((item) => item.id === paletteId) ?? AJIN_PALETTES[0];
  const status = commissionStatus(commission, motif, paletteId);

  const cloth = useMemo(
    () =>
      generatePattern({
        intention: commission.id,
        warp: 16,
        weft: 16,
        motif,
        palette: { warp: palette.warp, weft: palette.weft, accent: palette.accent },
        seed: 20261128,
      }),
    [commission.id, motif, palette],
  );

  function Swatch({ forMotif, forPalette, forCommission }: { forMotif: AjinMotif; forPalette: string; forCommission: string }) {
    const p = AJIN_PALETTES.find((item) => item.id === forPalette) ?? AJIN_PALETTES[0];
    const pattern = generatePattern({
      intention: forCommission,
      warp: 16,
      weft: 16,
      motif: forMotif,
      palette: { warp: p.warp, weft: p.weft, accent: p.accent },
      seed: 20261128,
    });
    return <ClothSvg cells={pattern.cells} warp={p.warp} weft={p.weft} accent={p.accent} />;
  }

  function deliver() {
    if (!status.ready || phase !== "judged") return;
    setDelivered((previous) => [...previous, { id: commission.id, motif, paletteId }]);
    setPhase("delivered");
  }

  function next() {
    setIndex((value) => value + 1);
    setPhase("choose");
    setMotif("wave");
    setPaletteId("ink");
  }

  function restart() {
    setIndex(0);
    setPhase("choose");
    setMotif("wave");
    setPaletteId("ink");
    setDelivered([]);
  }

  return (
    <div className={`${cardClass} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={`text-[14px] font-semibold ${nameClass}`}>
          {pick(persona.name, lang)}
        </p>
        <div className="flex items-center gap-1.5" aria-hidden>
          {COMMISSIONS.map((item, itemIndex) => (
            <span
              key={item.id}
              className={`h-1 w-8 rounded-full ${
                finished || itemIndex < index
                  ? "bg-[#07C160]"
                  : itemIndex === index
                    ? "bg-[#576B95]"
                    : "bg-[#E5E5E5]"
              }`}
            />
          ))}
        </div>
      </div>

      {finished ? (
        <div className="mt-4">
          <p className="text-[17px] font-medium text-[#191919]">{AJIN_FINALE.title[lang]}</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {delivered.map((item) => (
              <div key={item.id}>
                <Swatch forMotif={item.motif} forPalette={item.paletteId} forCommission={item.id} />
              </div>
            ))}
          </div>
          <div className={`${factCardClass} mt-4 p-4`}>
            <p className={eyebrowClass}>{STUDIO_COPY.historyNote[lang]}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[#3d3d3d]">
              {AJIN_FINALE.takeaway[lang]}
            </p>
          </div>
          <button type="button" className={`${primaryButton} mt-4 mr-2`} onClick={() => {
            const choices = delivered.map((item) => {
              const customer = COMMISSIONS.find((entry) => entry.id === item.id)!;
              const colour = AJIN_PALETTES.find((entry) => entry.id === item.paletteId)!;
              return `${customer.customer[lang]}: ${t(MOTIF_LABEL[item.motif], lang)}, ${colour.name[lang]}`;
            }).join("; ");
            openConversation(persona.id);
            void send(persona.id, `${choices}\n${STUDIO_COPY.discussPrompt[lang]}`);
          }}>{STUDIO_COPY.discussChoices[lang]}</button>
          <button type="button" onClick={restart} className={`${ghostButton} mt-4`}>
            {STUDIO_COPY.restart[lang]}
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-5 min-[1024px]:grid-cols-2">
          <div>
            <p className={eyebrowClass}>{commission.customer[lang]}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-[#191919]">
              {commission.request[lang]}
            </p>

            <p className={`mt-4 ${eyebrowClass}`}>{STUDIO_COPY.chooseMotif[lang]}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {MOTIFS.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={phase === "delivered"}
                  onClick={() => {
                    setMotif(item);
                    setPhase("choose");
                  }}
                  aria-pressed={motif === item}
                  className={`rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
                    motif === item
                      ? "border-[#07C160] bg-[#07C160] text-white"
                      : "border-[#E5E5E5] bg-white text-[#3d3d3d] hover:border-[#07C160]"
                  }`}
                >
                  {t(MOTIF_LABEL[item], lang)}
                </button>
              ))}
            </div>

            <p className={`mt-4 ${eyebrowClass}`}>{STUDIO_COPY.chooseColour[lang]}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {AJIN_PALETTES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  disabled={phase === "delivered"}
                  onClick={() => {
                    setPaletteId(item.id);
                    setPhase("choose");
                  }}
                  aria-pressed={paletteId === item.id}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
                    paletteId === item.id
                      ? "border-[#07C160] bg-[#07C160]/5 text-[#191919]"
                      : "border-[#E5E5E5] bg-white text-[#3d3d3d] hover:border-[#07C160]"
                  }`}
                >
                  <span className="flex" aria-hidden>
                    <span className="size-3 rounded-l-full" style={{ background: item.warp }} />
                    <span className="size-3 rounded-r-full" style={{ background: item.weft }} />
                  </span>
                  {item.name[lang]}
                </button>
              ))}
            </div>

            {phase !== "delivered" ? (
              <button
                type="button"
                onClick={() => (status.ready && phase === "judged" ? deliver() : setPhase("judged"))}
                className={`${primaryButton} mt-5 w-full`}
              >
                {status.ready && phase === "judged"
                  ? STUDIO_COPY.deliver[lang]
                  : STUDIO_COPY.askAjin[lang]}
              </button>
            ) : null}
          </div>

          <div>
            <ClothSvg cells={cloth.cells} warp={palette.warp} weft={palette.weft} accent={palette.accent} />
            <div className="mt-3 min-h-16">
              {phase === "choose" ? (
                <p className="text-[13px] text-[#666666]">
                  {lang === "zh"
                    ? "先听听客人要什么，再挑纹样和丝色，织好了请阿锦看一眼。"
                    : "Listen to the customer, choose motif and colour, then ask A-Jin to look."}
                </p>
              ) : null}
              {phase === "judged" ? (
                <p
                  className={`text-[14px] leading-relaxed ${
                    status.ready ? "text-[#07C160]" : "text-[#3d3d3d]"
                  }`}
                >
                  {status.ready ? commission.delight[lang] : commission.hint[lang]}
                </p>
              ) : null}
              {phase === "delivered" ? (
                <div>
                  <div className={`${factCardClass} p-4`}>
                    <p className={eyebrowClass}>{STUDIO_COPY.historyNote[lang]}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#3d3d3d]">
                      {commission.note[lang]}
                    </p>
                  </div>
                  <button type="button" onClick={next} className={`${primaryButton} mt-3 w-full`}>
                    {STUDIO_COPY.nextCustomer[lang]}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ClothSvg({
  cells,
  warp,
  weft,
  accent,
}: {
  cells: number[][];
  warp: string;
  weft: string;
  accent: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${cells[0].length} ${cells.length}`}
      shapeRendering="crispEdges"
      className="w-full rounded-md border border-[#E5E5E5] bg-white"
      role="img"
      aria-label="brocade"
    >
      {cells.map((row, r) =>
        row.map((value, c) => (
          <rect
            key={`${r}-${c}`}
            x={c}
            y={r}
            width={1}
            height={1}
            fill={value === 0 ? weft : value === 2 ? accent : warp}
          />
        )),
      )}
    </svg>
  );
}
