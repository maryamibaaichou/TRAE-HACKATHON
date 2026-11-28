import type { L, WeaveParams, WeavePattern } from "@/lib/types";

/**
 * Deterministic weaving engine.
 * Same params ⇒ same cloth. Pure TS, no DOM, unit-testable.
 */

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, Math.round(n)));

function motifCell(
  motif: WeaveParams["motif"],
  row: number,
  col: number,
  rows: number,
  cols: number,
  rand: () => number,
): number {
  const cx = (cols - 1) / 2;
  const cy = (rows - 1) / 2;
  const dx = Math.abs(col - cx);
  const dy = Math.abs(row - cy);

  switch (motif) {
    case "cloud": {
      const wave = Math.sin((col / cols) * Math.PI * 3 + row * 0.7);
      const band = (row + Math.round(wave * 2) + 20) % 7;
      if (band === 0 || band === 1) return 1;
      if (band === 2 && rand() > 0.55) return 1;
      return 0;
    }
    case "lozenge": {
      const d = (dx + dy) % 7;
      if (d === 0) return 2;
      if (d === 1 || d === 2) return 1;
      // small inner diamond
      if (dx <= 1 && dy <= 1) return 2;
      return 0;
    }
    case "bird": {
      // mirrored paired birds: wings sweep up from the centre
      const wing = Math.abs(col - cx) / cx;
      const ridge = rows * 0.58 - wing * wing * rows * 0.34;
      const dist = Math.abs(row - ridge);
      if (dist < 0.9) return 2;
      if (dist < 2.2 && dx > 1) return 1;
      if (dy < 1.2 && dx < cols * 0.18) return 1;
      return 0;
    }
    case "wave": {
      const phase = Math.sin((col / cols) * Math.PI * 4) * 1.8;
      const band = Math.abs(row - (rows * 0.5 + phase));
      if (band < 1.2) return 1;
      if ((row + col) % 9 === 0) return 2;
      if (band > rows * 0.32 && band < rows * 0.38) return 1;
      return 0;
    }
    case "star": {
      const d = dx + dy;
      if (d === 0) return 2;
      if (d === 1) return 1;
      if (dx === 2 && dy === 0) return 1;
      if (dy === 2 && dx === 0) return 1;
      // sparse scatter
      if (rand() > 0.94) return 2;
      return 0;
    }
  }
}

function buildInscription(intention: string, seed: number): L {
  const clean = intention.trim();
  const n = clean.replace(/\s/g, "").length;
  const zhPool =
    n < 12
      ? [
          "此锦记一句未说完的话。",
          "经线替你把话说完。",
          "留白处，正是要说的。",
        ]
      : n < 40
        ? [
            "此锦记一段心事，边上留了三根空经。",
            "花本里藏着一个名字，织的人知道。",
            "愿你走远时，仍记得回头的路。",
          ]
        : [
            "此锦很长，像一句舍不得说完的话。",
            "把日子拆成经线，再一根根织回去。",
            "所有的耐心，最后都成了花纹。",
          ];
  const enPool =
    n < 12
      ? [
          "A brocade for a sentence left unfinished.",
          "The warp finishes the sentence for you.",
          "The empty band is the part that speaks.",
        ]
      : n < 40
        ? [
            "A brocade for a quiet worry, with three empty warps at the edge.",
            "A name is hidden in the pattern book; the weaver knows it.",
            "May the road home stay visible when you go far.",
          ]
        : [
            "A long cloth, like a sentence one is reluctant to end.",
            "Break the days into warp threads, then weave them back.",
            "All that patience ends up as a pattern.",
          ];
  const idx = seed % 3;
  return { zh: zhPool[idx], en: enPool[idx] };
}

export function generatePattern(params: WeaveParams): WeavePattern {
  const cols = clamp(params.warp, 8, 24);
  const rows = clamp(params.weft, 8, 24);
  const seed = hashString(`${params.intention}|${params.motif}|${params.seed}|${cols}x${rows}`);
  const rand = mulberry32(seed);

  const cells: number[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: number[] = [];
    for (let c = 0; c < cols; c++) {
      row.push(motifCell(params.motif, r, c, rows, cols, rand));
    }
    cells.push(row);
  }

  // Selvedge: neat accent edge, like a woven border.
  for (let r = 0; r < rows; r++) {
    if (r % 3 === 0) {
      cells[r][0] = 2;
      cells[r][cols - 1] = 2;
    }
  }

  const cards = cells.map((row) => row.map((v) => (v === 0 ? "0" : "1")).join(""));
  const liftPlan = cells.map((row) =>
    row.reduce<number[]>((acc, v, i) => {
      if (v !== 0) acc.push(i);
      return acc;
    }, []),
  );

  return {
    cols,
    rows,
    cells,
    cards,
    liftPlan,
    inscription: buildInscription(params.intention, seed),
  };
}
