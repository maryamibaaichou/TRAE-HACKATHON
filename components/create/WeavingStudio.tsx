"use client";

import { useMemo, useRef, useState } from "react";
import { Download, Shuffle, Sparkles } from "lucide-react";
import { generatePattern } from "@/lib/weaving";
import type { WeaveParams } from "@/lib/types";
import type { Persona } from "@/lib/types";
import { useApp } from "@/lib/store";
import { pick, t } from "@/lib/i18n";

const MOTIFS: { id: WeaveParams["motif"]; key: string }[] = [
  { id: "cloud", key: "motifCloud" },
  { id: "lozenge", key: "motifLozenge" },
  { id: "bird", key: "motifBird" },
  { id: "wave", key: "motifWave" },
  { id: "star", key: "motifStar" },
];

const PALETTES = [
  { warp: "#1E4A40", weft: "#E8DCC3", accent: "#B0843F" },
  { warp: "#A33A2F", weft: "#F0E3C8", accent: "#7A2A22" },
  { warp: "#2F3E52", weft: "#EADFC8", accent: "#B0843F" },
];

const CELL = 15;

export function WeavingStudio({ persona }: { persona: Persona }) {
  const { lang } = useApp();
  const [intention, setIntention] = useState(
    lang === "zh"
      ? "给要远行的朋友织一段锦，愿他路上有灯。"
      : "A brocade for a friend leaving — may there be a lamp on the road.",
  );
  const [warp, setWarp] = useState(16);
  const [weft, setWeft] = useState(16);
  const [motif, setMotif] = useState<WeaveParams["motif"]>("cloud");
  const [palette, setPalette] = useState(0);
  const [seed, setSeed] = useState(7);
  const [view, setView] = useState<"cloth" | "cards">("cloth");
  const [machineLine, setMachineLine] = useState("");
  const [weaveToken, setWeaveToken] = useState(0);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const params: WeaveParams = {
    intention,
    warp,
    weft,
    motif,
    palette: PALETTES[palette],
    seed,
  };
  const pattern = useMemo(() => generatePattern(params), [
    intention,
    warp,
    weft,
    motif,
    palette,
    seed,
  ]);

  const w = pattern.cols * CELL;
  const h = pattern.rows * CELL;
  const colors = PALETTES[palette];

  const saveSvg = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `timebridge-${persona.id}-${motif}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isAda = persona.id === "ada";

  return (
    <div className="grid gap-5 lg:grid-cols-[330px_minmax(0,1fr)]">
      {/* controls */}
      <div className="paper-panel h-fit rounded-sm p-5">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
          {isAda ? t("punchCards", lang) : t("liftPlan", lang)}
        </p>
        <h3 className="mt-1.5 font-display text-xl">{pick(persona.challenge!.title, lang)}</h3>
        <p className="mt-2 text-xs leading-relaxed text-ink-soft">
          {pick(persona.challenge!.brief, lang)}
        </p>

        <label className="mt-5 block text-[10px] uppercase tracking-[0.24em] text-gold">
          {t("intention", lang)}
        </label>
        <textarea
          value={intention}
          onChange={(e) => setIntention(e.target.value)}
          rows={3}
          maxLength={120}
          placeholder={t("intentionPlaceholder", lang)}
          className="mt-1.5 w-full resize-none border border-gold/30 bg-paper px-3 py-2 text-[13px] leading-relaxed text-ink outline-none focus:border-gold"
        />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              {t("warp", lang)} · {warp}
            </p>
            <input
              type="range"
              min={8}
              max={24}
              value={warp}
              onChange={(e) => setWarp(Number(e.target.value))}
              className="mt-1 w-full accent-[#1E4A40]"
              aria-label={t("warp", lang)}
            />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
              {t("weft", lang)} · {weft}
            </p>
            <input
              type="range"
              min={8}
              max={24}
              value={weft}
              onChange={(e) => setWeft(Number(e.target.value))}
              className="mt-1 w-full accent-[#1E4A40]"
              aria-label={t("weft", lang)}
            />
          </div>
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-gold">
          {t("motif", lang)}
        </p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {MOTIFS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMotif(m.id)}
              className={`border px-2.5 py-1 text-[11px] transition-colors ${
                motif === m.id
                  ? "border-jade bg-jade text-ivory"
                  : "border-gold/35 text-ink-soft hover:border-gold"
              }`}
            >
              {t(m.key, lang)}
            </button>
          ))}
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-gold">
          {t("palette", lang)}
        </p>
        <div className="mt-1.5 flex gap-2">
          {PALETTES.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPalette(i)}
              className={`flex h-7 w-11 overflow-hidden border ${
                palette === i ? "border-ink" : "border-gold/30"
              }`}
              aria-label={`palette ${i + 1}`}
            >
              <span className="h-full flex-1" style={{ background: p.warp }} />
              <span className="h-full flex-1" style={{ background: p.accent }} />
              <span className="h-full flex-1" style={{ background: p.weft }} />
            </button>
          ))}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setSeed((s) => s + 1);
              setWeaveToken((v) => v + 1);
            }}
            className="flex flex-1 items-center justify-center gap-1.5 bg-jade px-3 py-2 text-xs text-ivory transition-opacity hover:opacity-90"
          >
            <Sparkles className="size-3.5" strokeWidth={1.6} />
            {t("weave", lang)}
          </button>
          <button
            type="button"
            onClick={() => setSeed(Math.floor(Math.random() * 999))}
            className="flex items-center justify-center gap-1.5 border border-ink/25 px-3 py-2 text-xs text-ink-soft hover:border-jade hover:text-jade"
          >
            <Shuffle className="size-3.5" strokeWidth={1.6} />
            {t("shuffle", lang)}
          </button>
        </div>

        <p className="mt-4 border-l border-gold/50 pl-2.5 text-[11px] leading-relaxed text-muted">
          {isAda ? t("weavingNoteAda", lang) : t("weavingNoteArtisan", lang)}
        </p>
      </div>

      {/* cloth */}
      <div className="min-w-0">
        <div className="paper-panel rounded-sm p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              {isAda ? t("weavingTrack", lang) : t("weavingTrack", lang)} · {pick(persona.name, lang)}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex border border-gold/30 text-[10px]">
                <button
                  type="button"
                  onClick={() => setView("cloth")}
                  className={`px-2 py-1 ${view === "cloth" ? "bg-jade text-ivory" : "text-ink-soft"}`}
                >
                  {lang === "zh" ? "织物" : "Cloth"}
                </button>
                <button
                  type="button"
                  onClick={() => setView("cards")}
                  className={`px-2 py-1 ${view === "cards" ? "bg-jade text-ivory" : "text-ink-soft"}`}
                >
                  {isAda ? (lang === "zh" ? "打孔卡片" : "Punch cards") : t("liftPlan", lang)}
                </button>
              </div>
              <button
                type="button"
                onClick={saveSvg}
                className="flex items-center gap-1 border border-gold/40 px-2 py-1 text-[10px] text-ink-soft hover:border-gold"
              >
                <Download className="size-3" strokeWidth={1.6} />
                {t("downloadPattern", lang)}
              </button>
            </div>
          </div>

          <div
            key={weaveToken}
            className="mt-4 flex justify-center overflow-x-auto bg-ivory-deep/40 p-4"
          >
            {view === "cloth" ? (
              <svg
                ref={svgRef}
                viewBox={`0 0 ${w} ${h}`}
                width={Math.min(w * 1.35, 560)}
                height={Math.min(h * 1.35, 560)}
                role="img"
                aria-label="woven pattern"
                className="border border-gold/40 shadow-[0_18px_36px_-26px_rgba(30,27,22,0.7)]"
              >
                <defs>
                  <linearGradient id="tb-silk" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
                    <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <rect width={w} height={h} fill={colors.weft} />
                {pattern.cells.map((_, r) => (
                  <rect
                    key={`band-${r}`}
                    x={0}
                    y={r * CELL}
                    width={w}
                    height={CELL}
                    fill={r % 2 === 0 ? "#000000" : "#ffffff"}
                    opacity={0.035}
                  />
                ))}
                {pattern.cells.map((row, r) =>
                  row.map((v, c) => {
                    if (!v) return null;
                    const fill = v === 2 ? colors.accent : colors.warp;
                    return (
                      <rect
                        key={`c-${r}-${c}`}
                        x={c * CELL}
                        y={r * CELL}
                        width={CELL - 1.2}
                        height={CELL - 1.2}
                        fill={fill}
                        rx={0.8}
                        opacity={v === 2 ? 0.95 : 0.88}
                      />
                    );
                  }),
                )}
                {/* warp sheen */}
                {Array.from({ length: pattern.cols }).map((_, c) => (
                  <rect
                    key={`warp-${c}`}
                    x={c * CELL + CELL / 2 - 0.4}
                    y={0}
                    width={0.8}
                    height={h}
                    fill="#ffffff"
                    opacity={0.06}
                  />
                ))}
                <rect
                  x={0.5}
                  y={0.5}
                  width={w - 1}
                  height={h - 1}
                  fill="none"
                  stroke={colors.accent}
                  strokeWidth={1.4}
                />
                <rect width={w} height={h} fill="url(#tb-silk)" />
              </svg>
            ) : (
              <div className="w-full max-w-[560px] space-y-1.5">
                {pattern.cards.map((card, r) => (
                  <div
                    key={`card-${r}`}
                    className="flex items-center gap-2 rounded-[2px] border border-gold/35 bg-paper px-2 py-1 shadow-sm"
                  >
                    <span className="w-6 shrink-0 font-mono text-[9px] text-muted">
                      {String(r + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-1 justify-between">
                      {card.split("").map((hole, c) => (
                        <span
                          key={c}
                          className={`size-2 rounded-full ${
                            hole === "1"
                              ? "bg-ink shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]"
                              : "bg-transparent ring-1 ring-gold/25"
                          }`}
                          style={{ minWidth: 6 }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <p className="pt-2 font-mono text-[10px] leading-relaxed text-muted">
                  {pattern.liftPlan
                    .slice(0, 4)
                    .map((row, i) => `R${i + 1}: [${row.join(", ")}]`)
                    .join("  ")}
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 grid gap-4 border-t border-gold/20 pt-4 sm:grid-cols-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold">
                {t("inscription", lang)}
              </p>
              <p className="mt-1.5 font-display text-[15px] leading-relaxed text-ink">
                {pick(pattern.inscription, lang)}
              </p>
              {machineLine ? (
                <p className="mt-2 text-[11px] italic text-ink-soft">“{machineLine}”</p>
              ) : null}
              <input
                value={machineLine}
                onChange={(e) => setMachineLine(e.target.value)}
                maxLength={80}
                placeholder={t("machineLinePlaceholder", lang)}
                className="mt-3 w-full border border-gold/25 bg-paper px-2.5 py-1.5 text-[11px] text-ink outline-none focus:border-gold"
              />
            </div>
            <div className="text-[11px] leading-relaxed text-muted">
              <p>{t("cardsExplainer", lang)}</p>
              <p className="mt-2">{t("loomExplainer", lang)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
