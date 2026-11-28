"use client";

import { useState } from "react";
import type { Lang, WeavePattern } from "@/lib/types";
import { t } from "@/lib/i18n";
import { cardClass, eyebrowClass } from "./ui";

/**
 * The same weave data, two historical vocabularies:
 *   Ada  — punched cards (hole = lift the warp)
 *   A-Jin — the pattern book's lifting order
 */
export function PunchCards({
  pattern,
  lang,
  hoverCol,
  onHoverCol,
}: {
  pattern: WeavePattern;
  lang: Lang;
  hoverCol: number | null;
  onHoverCol: (col: number | null) => void;
}) {
  const [view, setView] = useState<"cards" | "lift">("cards");

  return (
    <div className={`${cardClass} min-w-0 p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className={eyebrowClass}>{t("punchCards", lang)}</p>
        <div className="inline-flex rounded-full border border-[#E5E5E5] bg-white p-0.5">
          {(
            [
              { id: "cards", label: t("punchCards", lang) },
              { id: "lift", label: t("liftPlan", lang) },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              aria-pressed={view === item.id}
              className={`rounded-full px-3 py-1 text-[11px] transition-colors duration-200 ${
                view === item.id
                  ? "bg-[#07C160] text-[#f7f2e6]"
                  : "text-[#3d3d3d] hover:text-[#07C160]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        {view === "cards" ? (
          <div className="min-w-max">
            <div className="flex items-center gap-[3px] pb-1 pl-7">
              {Array.from({ length: pattern.cols }, (_, col) => (
                <span
                  key={col}
                  className={`w-[11px] text-center text-[8px] tabular-nums transition-colors ${
                    hoverCol === col ? "text-[#191919]" : "text-[#888888]/70"
                  }`}
                >
                  {col + 1}
                </span>
              ))}
            </div>
            {pattern.cards.map((card, row) => (
              <div key={row} className="flex items-center gap-[3px] py-[1.5px]">
                <span className="w-7 shrink-0 text-right text-[8px] tabular-nums text-[#888888]/70">
                  {row + 1}
                </span>
                {Array.from(card, (hole, col) => (
                  <button
                    key={col}
                    type="button"
                    aria-label={lang === "zh" ? `第${row + 1}行，第${col + 1}列，${hole === "1" ? "提经" : "不提经"}` : `row ${row + 1} col ${col + 1}, ${hole === "1" ? "warp lifted" : "warp not lifted"}`}
                    onMouseEnter={() => onHoverCol(col)}
                    onFocus={() => onHoverCol(col)}
                    onMouseLeave={() => onHoverCol(null)}
                    onBlur={() => onHoverCol(null)}
                    className={`size-[11px] rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191919] ${
                      hole === "1"
                        ? "border-[#07C160] bg-[#07C160]"
                        : "border-[#E5E5E5] bg-white"
                    } ${hoverCol === col ? "ring-1 ring-[#07C160] ring-offset-[1px]" : ""}`}
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="min-w-max space-y-[3px]">
            {pattern.cards.map((card, row) => {
              const lifted = Array.from(card).flatMap((value, col) =>
                value === "1" ? [col + 1] : [],
              );
              return (
                <div key={row} className="flex items-center gap-2">
                  <span className="w-7 shrink-0 text-right text-[9px] tabular-nums text-[#888888]/70">
                    {row + 1}
                  </span>
                  <div className="flex flex-wrap gap-[3px]">
                    {lifted.length === 0 ? (
                      <span className="text-[9px] text-[#888888]/60">—</span>
                    ) : (
                      lifted.map((col) => (
                        <button
                          key={col}
                          type="button"
                          onMouseEnter={() => onHoverCol(col - 1)}
                          onFocus={() => onHoverCol(col - 1)}
                          onMouseLeave={() => onHoverCol(null)}
                          onBlur={() => onHoverCol(null)}
                          className={`w-[17px] rounded-[1px] border py-[1px] text-center text-[8px] tabular-nums transition-colors duration-150 ${
                            hoverCol === col - 1
                              ? "border-[#07C160] bg-[#07C160]/10 text-[#191919]"
                              : "border-ink/20 text-[#3d3d3d]"
                          }`}
                        >
                          {col}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
