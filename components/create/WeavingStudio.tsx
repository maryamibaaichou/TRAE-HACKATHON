"use client";

import { useMemo, useRef, useState } from "react";
import type { ReactElement } from "react";
import { Download, Shuffle, Sparkles } from "lucide-react";
import type { Lang, Persona, WeaveParams } from "@/lib/types";
import { pick, t } from "@/lib/i18n";
import { WEAVE_MAX, WEAVE_MIN, WEAVE_MOTIFS, generatePattern } from "@/lib/weaving";
import { WEAVE_GOALS } from "@/lib/workshops";
import { PunchCards } from "./PunchCards";
import {
  STUDIO_COPY,
  cardClass,
  eyebrowClass,
  ghostButton,
  inputClass,
  primaryButton,
} from "./ui";

const PALETTES = [
  {
    id: "indigo",
    name: { zh: "青金", en: "Indigo gold" },
    warp: "#1e4a40",
    weft: "#ece2cf",
    accent: "#b0843f",
  },
  {
    id: "ink",
    name: { zh: "墨与月白", en: "Ink & moon" },
    warp: "#1e1b16",
    weft: "#f5efe2",
    accent: "#b0843f",
  },
  {
    id: "jade",
    name: { zh: "青玉", en: "Jade" },
    warp: "#133029",
    weft: "#dfe6dd",
    accent: "#b0843f",
  },
  {
    id: "cinnabar",
    name: { zh: "蜀锦朱砂", en: "Shu cinnabar" },
    warp: "#a33a2f",
    weft: "#f5efe2",
    accent: "#b0843f",
  },
] as const;

type PaletteId = (typeof PALETTES)[number]["id"];

const MOTIF_LABEL: Record<WeaveParams["motif"], string> = {
  cloud: "motifCloud",
  lozenge: "motifLozenge",
  bird: "motifBird",
  wave: "motifWave",
  star: "motifStar",
};

const CANVAS = 560;
const PAD = 16;

function ThreadCell({
  value,
  x,
  y,
  w,
  h,
  colors,
}: {
  value: number;
  x: number;
  y: number;
  w: number;
  h: number;
  colors: { warp: string; weft: string; accent: string };
}): ReactElement | null {
  const cx = x + w / 2;
  const cy = y + h / 2;

  if (value === 0) {
    // Ground is drawn once per row as continuous weft; no per-cell node needed.
    return null;
  }

  if (value === 2) {
    return (
      <g>
        <line
          x1={cx}
          y1={y}
          x2={cx}
          y2={y + h}
          stroke={colors.accent}
          strokeWidth={w * 0.52}
        />
        <line
          x1={cx - w * 0.15}
          y1={y}
          x2={cx - w * 0.15}
          y2={y + h}
          stroke="#ffffff"
          strokeOpacity={0.2}
          strokeWidth={Math.max(0.5, w * 0.045)}
        />
        <circle
          cx={cx}
          cy={cy}
          r={Math.min(w, h) * 0.13}
          fill={colors.accent}
          stroke="rgba(30,27,22,0.25)"
          strokeWidth={0.5}
        />
      </g>
    );
  }

  return (
    <g>
      <line
        x1={cx}
        y1={y}
        x2={cx}
        y2={y + h}
        stroke={colors.warp}
        strokeWidth={w * 0.62}
      />
      <line
        x1={cx - w * 0.14}
        y1={y}
        x2={cx - w * 0.14}
        y2={y + h}
        stroke="#ffffff"
        strokeOpacity={0.17}
        strokeWidth={Math.max(0.5, w * 0.05)}
      />
      <line
        x1={cx + w * 0.18}
        y1={y}
        x2={cx + w * 0.18}
        y2={y + h}
        stroke="#000000"
        strokeOpacity={0.1}
        strokeWidth={Math.max(0.4, w * 0.035)}
      />
    </g>
  );
}

export function WeavingStudio({
  persona,
  lang,
  showCommission = true,
}: {
  persona: Persona;
  lang: Lang;
  showCommission?: boolean;
}) {
  const ada = persona.id === "ada";
  const [intention, setIntention] = useState("");
  const [warp, setWarp] = useState(16);
  const [weft, setWeft] = useState(16);
  // Start away from the commission so the learner must choose its motif and colour.
  const [motif, setMotif] = useState<WeaveParams["motif"]>("wave");
  const [paletteChoice, setPaletteChoice] = useState<PaletteId | null>("indigo");
  const [seed, setSeed] = useState(20261128);
  const [machineLine, setMachineLine] = useState("");
  const [weaveKey, setWeaveKey] = useState(0);
  const [hoverCol, setHoverCol] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Same engine; each persona only shifts the default colour emphasis, and an
  // explicit user choice always wins over that default.
  const paletteId = paletteChoice ?? (ada ? "indigo" : "cinnabar");

  const palette = PALETTES.find((item) => item.id === paletteId) ?? PALETTES[0];
  const colors = useMemo(
    () => ({ warp: palette.warp, weft: palette.weft, accent: palette.accent }),
    [palette],
  );

  const pattern = useMemo(
    () =>
      generatePattern({
        intention,
        warp,
        weft,
        motif,
        palette: colors,
        seed,
      }),
    [intention, warp, weft, motif, colors, seed],
  );

  const conflict = persona.challenge?.constraints ?? [];
  const limitMatch = conflict[0] ? pick(conflict[0], lang).match(/\d+/) : null;
  const intentionLimit = limitMatch ? Number(limitMatch[0]) : 0;
  const intentionCount = Array.from(intention.trim()).length;

  // A concrete commission instead of an open-ended canvas: Ada reproduces a
  // sample by changing instructions, A-Jin fills a client's motif and colour.
  const goal = WEAVE_GOALS[ada ? "ada" : "artisan"];
  const target = goal.target;
  const targetPattern = useMemo(
    () =>
      ada
        ? generatePattern({
            intention,
            warp: target.warp,
            weft: target.weft,
            motif: target.motif,
            palette: colors,
            seed,
          })
        : null,
    [ada, intention, target.warp, target.weft, target.motif, colors, seed],
  );
  const checks = [
    { label: t(MOTIF_LABEL[target.motif], lang), ok: motif === target.motif },
    ...(ada
      ? [
          { label: `${t("warp", lang)} ${target.warp}`, ok: warp === target.warp },
          { label: `${t("weft", lang)} ${target.weft}`, ok: weft === target.weft },
        ]
      : [
          {
            label: (PALETTES.find((item) => item.id === target.palette) ?? PALETTES[0]).name[lang],
            ok: paletteId === target.palette,
          },
        ]),
  ];
  const achieved = checks.every((check) => check.ok);

  const patternWidth = CANVAS - PAD * 2;
  const cellW = patternWidth / pattern.cols;
  const cellH = patternWidth / pattern.rows;

  function download(href: string, name: string) {
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 4000);
  }

  function savePattern(format: "svg" | "png") {
    const node = svgRef.current;
    if (!node) return;
    const clone = node.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.removeAttribute("class");
    const markup = new XMLSerializer().serializeToString(clone);
    const base = `timebridge-${motif}-${pattern.cols}x${pattern.rows}-${seed}`;

    if (format === "svg") {
      download(
        URL.createObjectURL(
          new Blob([markup], { type: "image/svg+xml;charset=utf-8" }),
        ),
        `${base}.svg`,
      );
      return;
    }

    const source = URL.createObjectURL(
      new Blob([markup], { type: "image/svg+xml;charset=utf-8" }),
    );
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1600;
      const context = canvas.getContext("2d");
      if (context) context.drawImage(image, 0, 0, 1600, 1600);
      URL.revokeObjectURL(source);
      canvas.toBlob((blob) => {
        if (blob) download(URL.createObjectURL(blob), `${base}.png`);
      }, "image/png");
    };
    image.onerror = () => URL.revokeObjectURL(source);
    image.src = source;
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
      <aside className={`${cardClass} p-5 sm:p-6`}>
        <div className="flex items-center gap-3">
          <span className="size-11 shrink-0 overflow-hidden rounded-full border border-[#E5E5E5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={persona.portrait}
              alt={pick(persona.name, lang)}
              className="size-full object-cover"
            />
          </span>
          <div className="min-w-0">
            <p className="text-lg leading-tight text-[#191919]">
              {pick(persona.name, lang)}
            </p>
            <p className="truncate text-[11px] text-[#888888]">
              {pick(persona.title, lang)}
            </p>
          </div>
        </div>

        {persona.weavingFraming ? (
          <p className="mt-3 border-l border-[#E5E5E5] pl-3 text-xs leading-relaxed text-[#3d3d3d]">
            {pick(persona.weavingFraming, lang)}
          </p>
        ) : null}

        <div className="mt-5">
          <label
            htmlFor="weave-intention"
            className="flex items-baseline justify-between gap-2"
          >
            <span className={eyebrowClass}>{t("intention", lang)}</span>
            <span
              className={`text-[10px] tabular-nums ${
                intentionLimit > 0 && intentionCount > intentionLimit
                  ? "text-[#E6A23C]"
                  : "text-[#888888]"
              }`}
            >
              {intentionCount}
              {intentionLimit > 0 ? ` / ${intentionLimit}` : null}{" "}
              {STUDIO_COPY.characters[lang]}
            </span>
          </label>
          <textarea
            id="weave-intention"
            value={intention}
            onChange={(event) => setIntention(event.target.value)}
            rows={3}
            placeholder={t("intentionPlaceholder", lang)}
            className={`${inputClass} mt-2 resize-y text-sm leading-6`}
          />
        </div>

        <div className="mt-5 space-y-4">
          {(
            [
              { key: "warp", value: warp, set: setWarp },
              { key: "weft", value: weft, set: setWeft },
            ] as const
          ).map((control) => (
            <div key={control.key}>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor={`weave-${control.key}`}
                  className={eyebrowClass}
                >
                  {t(control.key, lang)}
                </label>
                <span className="text-xs tabular-nums text-[#191919]">
                  {control.value}
                </span>
              </div>
              <input
                id={`weave-${control.key}`}
                type="range"
                min={WEAVE_MIN}
                max={WEAVE_MAX}
                step={1}
                value={control.value}
                onChange={(event) => control.set(Number(event.target.value))}
                className="mt-1 w-full accent-[#07C160]"
              />
            </div>
          ))}
        </div>

        <div className="mt-5">
          <p className={eyebrowClass}>{t("motif", lang)}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {WEAVE_MOTIFS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setMotif(item)}
                aria-pressed={motif === item}
                className={`rounded-full border px-3 py-1 text-[13px] transition-colors duration-200 ${
                  motif === item
                    ? "border-[#07C160] bg-[#07C160] text-[#f7f2e6]"
                    : "border-[#E5E5E5] bg-white text-[#3d3d3d] hover:border-[#07C160] hover:text-[#07C160]"
                }`}
              >
                {t(MOTIF_LABEL[item], lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className={eyebrowClass}>{t("palette", lang)}</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {PALETTES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPaletteChoice(item.id)}
                aria-pressed={paletteId === item.id}
                className={`flex items-center gap-2 rounded-sm border px-2 py-1.5 text-left transition-colors duration-200 ${
                  paletteId === item.id
                    ? "border-[#07C160] bg-[#07C160]/10"
                    : "border-[#E5E5E5] bg-white hover:border-[#07C160]"
                }`}
              >
                <span className="flex shrink-0 gap-0.5">
                  {[item.warp, item.weft, item.accent].map((color) => (
                    <span
                      key={color}
                      className="size-2.5 rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="truncate text-[11px] text-[#3d3d3d]">
                  {item.name[lang]}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          {ada ? (
            <>
              <label htmlFor="machine-line" className="block">
                <span className={eyebrowClass}>{t("machineLine", lang)}</span>
              </label>
              <input
                id="machine-line"
                value={machineLine}
                onChange={(event) => setMachineLine(event.target.value)}
                placeholder={t("machineLinePlaceholder", lang)}
                className={`${inputClass} mt-2 text-[13px]`}
              />
            </>
          ) : conflict[2] ? (
            <p className="rounded-[2px] border border-[#E5E5E5] bg-[#F7F7F7] p-3 text-xs leading-relaxed text-[#3d3d3d]">
              {pick(conflict[2], lang)}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            className={`${primaryButton} flex-1`}
            onClick={() => setWeaveKey((key) => key + 1)}
          >
            <Sparkles className="size-4" />
            {t("weave", lang)}
          </button>
          <button
            type="button"
            className={`${ghostButton} flex-1`}
            onClick={() =>
              setSeed(Math.floor(Math.random() * 900000) + 100000)
            }
          >
            <Shuffle className="size-4" />
            {t("shuffle", lang)}
          </button>
        </div>
      </aside>

      <div className="min-w-0 space-y-5">
        {showCommission ? <div
          className={`${cardClass} p-5 sm:p-6 ${
            achieved ? "border-[#07C160]" : ""
          }`}
        >
          <p className={eyebrowClass}>{goal.title[lang]}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#3d3d3d]">
            {goal.objective[lang]}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {ada && targetPattern ? (
              <svg
                viewBox={`0 0 ${targetPattern.cols} ${targetPattern.rows}`}
                className="h-24 w-24 shrink-0 rounded-[2px] border border-[#E5E5E5] bg-white"
                role="img"
                aria-label={goal.title[lang]}
              >
                {targetPattern.cells.map((row, r) =>
                  row.map((value, c) =>
                    value === 0 ? null : (
                      <rect
                        key={`${r}-${c}`}
                        x={c}
                        y={r}
                        width={1}
                        height={1}
                        fill={value === 2 ? colors.accent : colors.warp}
                      />
                    ),
                  ),
                )}
              </svg>
            ) : null}
            <ul className="min-w-40 flex-1 space-y-1.5">
              {checks.map((check) => (
                <li
                  key={check.label}
                  className={`flex items-center gap-2 text-[13px] ${
                    check.ok ? "text-[#07C160]" : "text-[#888888]"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      check.ok ? "bg-[#07C160]" : "bg-[#E5E5E5]"
                    }`}
                    aria-hidden
                  />
                  {check.label}
                  <span className="ml-auto text-[11px]">
                    {check.ok ? "✓" : "—"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {achieved ? (
            <p className="mt-4 border-l-2 border-[#07C160] bg-[#07C160]/5 p-3 text-sm leading-relaxed text-[#191919]">
              {goal.success[lang]}
            </p>
          ) : null}
        </div> : null}

        <div className={`${cardClass} p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className={eyebrowClass}>
              {t("weavingTrack", lang)} · {pattern.cols} × {pattern.rows}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={ghostButton}
                onClick={() => savePattern("svg")}
              >
                <Download className="size-3.5" />
                {t("downloadPattern", lang)}
              </button>
              <button
                type="button"
                className={ghostButton}
                onClick={() => savePattern("png")}
              >
                PNG
              </button>
            </div>
          </div>

          <svg
            ref={svgRef}
            viewBox={`0 0 ${CANVAS} ${CANVAS}`}
            className="mt-4 h-auto w-full"
            role="img"
            aria-label={pick(pattern.inscription, lang)}
          >
            <defs>
              <filter
                id="cloth-shadow"
                x="-12%"
                y="-12%"
                width="124%"
                height="124%"
              >
                <feDropShadow
                  dx="0"
                  dy="7"
                  stdDeviation="9"
                  floodColor="#1e1b16"
                  floodOpacity="0.2"
                />
              </filter>
              <filter
                id="cloth-grain"
                x="0%"
                y="0%"
                width="100%"
                height="100%"
              >
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.8"
                  numOctaves="3"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
            </defs>

            <g filter="url(#cloth-shadow)">
              <rect
                x={PAD}
                y={PAD}
                width={patternWidth}
                height={patternWidth}
                fill={palette.weft}
              />

              {/* Static cloth: continuous weft rows over a faint warp underlay. */}
              <g aria-hidden="true">
                {Array.from({ length: pattern.rows }, (_, rowIndex) => {
                  const y = PAD + (rowIndex + 0.5) * cellH;
                  return (
                    <g key={`weft-${rowIndex}`}>
                      <line
                        x1={PAD}
                        y1={y + cellH * 0.06}
                        x2={PAD + patternWidth}
                        y2={y + cellH * 0.06}
                        stroke="rgba(30,27,22,0.1)"
                        strokeWidth={cellH * 0.52}
                      />
                      <line
                        x1={PAD}
                        y1={y - cellH * 0.14}
                        x2={PAD + patternWidth}
                        y2={y - cellH * 0.14}
                        stroke="#ffffff"
                        strokeOpacity={0.38}
                        strokeWidth={Math.max(0.6, cellH * 0.07)}
                      />
                    </g>
                  );
                })}
                {Array.from({ length: pattern.cols }, (_, colIndex) => (
                  <line
                    key={`warp-${colIndex}`}
                    x1={PAD + (colIndex + 0.5) * cellW}
                    y1={PAD}
                    x2={PAD + (colIndex + 0.5) * cellW}
                    y2={PAD + patternWidth}
                    stroke="rgba(30,27,22,0.045)"
                    strokeWidth={cellW * 0.24}
                  />
                ))}
              </g>
              {pattern.cells.map((row, rowIndex) => (
                <g
                  key={`${weaveKey}-${rowIndex}`}
                  className="weave-row"
                  style={{ animationDelay: `${rowIndex * 26}ms` }}
                >
                  {row.map((value, colIndex) => (
                    <ThreadCell
                      key={colIndex}
                      value={value}
                      x={PAD + colIndex * cellW}
                      y={PAD + rowIndex * cellH}
                      w={cellW}
                      h={cellH}
                      colors={colors}
                    />
                  ))}
                </g>
              ))}

              <rect
                x={PAD}
                y={PAD}
                width={patternWidth}
                height={patternWidth}
                filter="url(#cloth-grain)"
                opacity="0.13"
              />

              <rect
                x={PAD}
                y={PAD}
                width={patternWidth}
                height={patternWidth}
                fill="none"
                stroke="rgba(176,132,63,0.55)"
                strokeWidth="1.25"
              />
              <line
                x1={PAD + 3.5}
                y1={PAD + 3.5}
                x2={PAD + 3.5}
                y2={PAD + patternWidth - 3.5}
                stroke="rgba(176,132,63,0.35)"
                strokeWidth="0.8"
              />
              <line
                x1={PAD + patternWidth - 3.5}
                y1={PAD + 3.5}
                x2={PAD + patternWidth - 3.5}
                y2={PAD + patternWidth - 3.5}
                stroke="rgba(176,132,63,0.35)"
                strokeWidth="0.8"
              />

              {hoverCol !== null ? (
                <rect
                  x={PAD + hoverCol * cellW}
                  y={PAD}
                  width={cellW}
                  height={patternWidth}
                  fill="rgba(176,132,63,0.16)"
                  stroke="rgba(176,132,63,0.5)"
                  strokeWidth="0.75"
                />
              ) : null}
            </g>
          </svg>

          <div className="mt-4 border-t border-[#E5E5E5] pt-3">
            <p className={eyebrowClass}>{t("inscription", lang)}</p>
            <p className="mt-1 text-sm leading-6 text-[#191919]">
              {pick(pattern.inscription, lang)}
            </p>
          </div>
        </div>

        <PunchCards
          pattern={pattern}
          lang={lang}
          hoverCol={hoverCol}
          onHoverCol={setHoverCol}
        />

        <div className="space-y-1.5 px-1 text-[11px] leading-relaxed text-[#888888]">
          <p>{t("cardsExplainer", lang)}</p>
          <p>{t("loomExplainer", lang)}</p>
          <p className="text-[#888888]">
            {ada ? t("weavingNoteAda", lang) : t("weavingNoteArtisan", lang)}
          </p>
        </div>
      </div>
    </div>
  );
}
