/* eslint-disable @next/next/no-img-element -- static images from /public */
"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Lang } from "@/lib/types";
import { tx } from "@/components/shell/copy";

/** Moments-style photo grid (3 columns, square tiles) with a full-screen viewer. */
export function PhotoGrid({ images, lang }: { images: string[]; lang: Lang }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = images.length;
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <div className={`mt-2 grid max-w-[300px] gap-1 ${n === 4 ? "grid-cols-2 max-w-[200px]" : "grid-cols-3"}`}>
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setOpen(i)} aria-label={lang === "zh" ? `查看图片 ${i + 1}` : `Open image ${i + 1}`} className="aspect-square overflow-hidden bg-[var(--wx-bg)]">
            <img src={src} alt="" loading="lazy" className="size-full object-cover transition-transform duration-200 hover:scale-[1.04]" />
          </button>
        ))}
      </div>

      {/* Portal to <body>: the screen transition uses transform, which would trap a fixed overlay. */}
      {open !== null && typeof document !== "undefined" ? createPortal(
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "zh" ? "虚构朋友圈图片" : "Fictional Moments images"}
          onClick={() => setOpen(null)}
        >
          <img
            src={images[open]}
            alt=""
            className="max-h-[86vh] max-w-[92vw] rounded-[4px] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <span className="absolute left-1/2 top-4 -translate-x-1/2 text-[14px] tabular-nums text-white/80">
            {lang === "zh" ? "虚构插画" : "Fictional illustration"} · {open + 1} / {n}
          </span>
          <button
            type="button"
            aria-label={tx("close", lang)}
            onClick={() => setOpen(null)}
            className="absolute right-4 top-3 grid size-10 place-items-center rounded-full text-white/85 hover:bg-white/10"
          >
            <X className="size-6" aria-hidden />
          </button>
          {n > 1 ? (
            <>
              <button
                type="button"
                aria-label={lang === "zh" ? "上一张" : "Previous image"}
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white/85 hover:bg-white/10"
              >
                <ChevronLeft className="size-7" aria-hidden />
              </button>
              <button
                type="button"
                aria-label={lang === "zh" ? "下一张" : "Next image"}
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-white/85 hover:bg-white/10"
              >
                <ChevronRight className="size-7" aria-hidden />
              </button>
            </>
          ) : null}
        </div>,
        document.body,
      ) : null}
    </>
  );
}
