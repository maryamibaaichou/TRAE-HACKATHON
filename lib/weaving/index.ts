import type { L, WeaveParams, WeavePattern } from "@/lib/types";

/**
 * TIMEBRIDGE weaving engine — deterministic, pure TypeScript, no React or DOM.
 *
 * The same parameters always produce the same cloth. Motifs are grown from a
 * seeded PRNG keyed on intention + motif + grid size + seed, so the pattern is a
 * reading of the intention rather than a random texture.
 */

export const WEAVE_MIN = 8;
export const WEAVE_MAX = 24;

/** Share of the cloth that may carry the accent thread. */
const ACCENT_BUDGET = 0.18;

export const WEAVE_MOTIFS: WeaveParams["motif"][] = [
  "cloud",
  "lozenge",
  "bird",
  "wave",
  "star",
];

/** FNV-1a — small, stable string hash for seeding. */
export function hashString(input: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clampWeaveSize(value: number): number {
  if (!Number.isFinite(value)) return WEAVE_MIN;
  return Math.min(WEAVE_MAX, Math.max(WEAVE_MIN, Math.round(value)));
}

type Grid = number[][];

function emptyGrid(cols: number, rows: number): Grid {
  return Array.from({ length: rows }, () => new Array<number>(cols).fill(0));
}

function setCell(grid: Grid, row: number, col: number, value = 1) {
  const line = grid[row];
  if (!line) return;
  if (col < 0 || col >= line.length) return;
  line[col] = value;
}

function cloudMotif(cols: number, rows: number, rng: () => number): Grid {
  const grid = emptyGrid(cols, rows);
  const bandHeight = Math.max(2, Math.round(rows / 4));
  const bands = Math.ceil(rows / bandHeight);

  for (let row = 0; row < rows; row += 1) {
    const band = Math.floor(row / bandHeight);
    const local = row - band * bandHeight;
    // Breathing gap at the top of each band: the layers read as separate cloths.
    if (local === 0) continue;
    const phase = band * 1.35 + rng() * 0.12;

    for (let col = 0; col < cols; col += 1) {
      const x = cols <= 1 ? 0 : col / (cols - 1);
      const crest = Math.sin(x * Math.PI * 2 + phase);
      if (crest > 0.18 - local * 0.035) setCell(grid, row, col, 1);
    }
  }

  if (bands > 0) {
    // Anchor the lowest band so the cloth does not float.
    const anchor = rows - 1;
    for (let col = 1; col < cols - 1; col += 2) setCell(grid, anchor, col, 1);
  }

  return grid;
}

function lozengeMotif(cols: number, rows: number, rng: () => number): Grid {
  const grid = emptyGrid(cols, rows);
  const period = 4 + Math.floor(rng() * 3);

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const down = (col + row) % period;
      const across = (col - row + cols * period) % period;
      if (down === 0 || across === 0) setCell(grid, row, col, 1);
      else if ((down === 1 || across === 1) && rng() < 0.22) setCell(grid, row, col, 1);
    }
  }

  return grid;
}

function birdMotif(cols: number, rows: number): Grid {
  const grid = emptyGrid(cols, rows);
  const mid = Math.floor(cols / 2);
  const half = Math.max(2, mid);

  for (let x = 0; x < half; x += 1) {
    const t = x / Math.max(1, half - 1);
    const top = Math.round((rows - 1) * (0.16 + 0.3 * (1 - t)));
    const body = Math.round((rows - 1) * (0.52 + 0.16 * (1 - t)));
    const bottom = Math.round((rows - 1) * (0.82 - 0.14 * t));

    setCell(grid, top, mid + x, 1);
    setCell(grid, top, mid - 1 - x, 1);
    setCell(grid, bottom, mid + x, 1);
    setCell(grid, bottom, mid - 1 - x, 1);
    if (x % 2 === 0) {
      setCell(grid, body, mid + x, 1);
      setCell(grid, body, mid - 1 - x, 1);
    }
  }

  const headRow = Math.max(0, Math.round((rows - 1) * 0.1));
  setCell(grid, headRow, mid, 1);
  setCell(grid, headRow, mid - 1, 1);

  return grid;
}

function waveMotif(cols: number, rows: number): Grid {
  const grid = emptyGrid(cols, rows);

  for (let row = 0; row < rows; row += 1) {
    const phase = row * 0.95;
    for (let col = 0; col < cols; col += 1) {
      const crest = Math.sin((col + row * 1.4) / 2.2 + phase * 0.2);
      if (crest > 0.22) setCell(grid, row, col, 1);
    }
  }

  return grid;
}

function starMotif(cols: number, rows: number, rng: () => number): Grid {
  const grid = emptyGrid(cols, rows);
  const clusters = Math.max(3, Math.round((cols * rows) / 42));
  const offsets: Array<[number, number]> = [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];

  for (let index = 0; index < clusters; index += 1) {
    const centerCol = 1 + Math.floor(rng() * (cols - 2));
    const centerRow = 1 + Math.floor(rng() * (rows - 2));
    for (const [dx, dy] of offsets) {
      setCell(grid, centerRow + dy, centerCol + dx, 1);
    }
    if (rng() > 0.55) {
      setCell(grid, centerRow + 2, centerCol, 1);
      setCell(grid, centerRow - 2, centerCol, 1);
      setCell(grid, centerRow, centerCol + 2, 1);
      setCell(grid, centerRow, centerCol - 2, 1);
    }
  }

  return grid;
}

function growMotif(
  motif: WeaveParams["motif"],
  cols: number,
  rows: number,
  rng: () => number,
): Grid {
  switch (motif) {
    case "lozenge":
      return lozengeMotif(cols, rows, rng);
    case "bird":
      return birdMotif(cols, rows);
    case "wave":
      return waveMotif(cols, rows);
    case "star":
      return starMotif(cols, rows, rng);
    case "cloud":
    default:
      return cloudMotif(cols, rows, rng);
  }
}

/** Accent thread marks the outer edge of the motif, never more than ~18% of cells. */
function addAccents(grid: Grid, cols: number, rows: number, rng: () => number) {
  const budget = Math.max(1, Math.floor(cols * rows * ACCENT_BUDGET));
  const candidates: Array<[number, number]> = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (grid[row][col] !== 0) continue;
      const touchesMotif =
        (grid[row - 1]?.[col] ?? 0) !== 0 ||
        (grid[row + 1]?.[col] ?? 0) !== 0 ||
        (grid[row]?.[col - 1] ?? 0) !== 0 ||
        (grid[row]?.[col + 1] ?? 0) !== 0;
      if (touchesMotif) candidates.push([row, col]);
    }
  }

  // Deterministic Fisher–Yates so accents are stable for a given seed.
  for (let index = candidates.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    [candidates[index], candidates[swap]] = [candidates[swap], candidates[index]];
  }

  candidates.slice(0, budget).forEach(([row, col]) => {
    grid[row][col] = 2;
  });
}

const INSCRIPTIONS: L[] = [
  { zh: "此锦记一句未说出口的话。", en: "A brocade for a sentence never spoken." },
  { zh: "线走到尽头，也算一种抵达。", en: "Where the thread ends is also an arrival." },
  { zh: "留白不是空缺，是等一个人回来。", en: "The gap is not absence; it is a waiting." },
  { zh: "一梭一梭，把急事织成慢事。", en: "Shuttle by shuttle, urgency becomes patience." },
  { zh: "花纹是自己长出来的，我只给了方向。", en: "The pattern grew itself; I only gave it a direction." },
  { zh: "愿你看见这匹布时，是个晴天。", en: "May it be a clear day when you see this cloth." },
];

function inscriptionFor(params: {
  intention: string;
  cols: number;
  rows: number;
  seed: number;
  motif: string;
}): L {
  const trimmed = params.intention.trim();
  const length = Array.from(trimmed).length;
  const index =
    (Math.abs(params.seed) + length + hashString(params.motif)) % INSCRIPTIONS.length;
  const base = INSCRIPTIONS[index];

  return {
    zh: `${base.zh}　以 ${params.cols} 根经线、${params.rows} 行纬线，记下 ${length} 个字。`,
    en: `${base.en} ${params.cols} warps and ${params.rows} weft rows, for ${length} characters.`,
  };
}

export function generatePattern(params: WeaveParams): WeavePattern {
  const cols = clampWeaveSize(params.warp);
  const rows = clampWeaveSize(params.weft);
  const intention = typeof params.intention === "string" ? params.intention : "";
  const seed = Number.isFinite(params.seed) ? Math.abs(Math.round(params.seed)) : 0;
  const motif = WEAVE_MOTIFS.includes(params.motif) ? params.motif : "cloud";

  const rng = mulberry32(
    (hashString(`${intention}|${motif}|${cols}x${rows}`) ^ seed) >>> 0,
  );

  const cells = growMotif(motif, cols, rows, rng);
  addAccents(cells, cols, rows, rng);

  const cards = cells.map((row) => row.map((cell) => (cell !== 0 ? "1" : "0")).join(""));

  const lifted = new Set<number>();
  for (let col = 0; col < cols; col += 1) {
    for (let row = 0; row < rows; row += 1) {
      if (cells[row][col] !== 0) {
        lifted.add(col);
        break;
      }
    }
  }
  const liftPlan = Array.from(lifted).sort((a, b) => a - b);

  return {
    cols,
    rows,
    cells,
    cards,
    liftPlan,
    inscription: inscriptionFor({ intention, cols, rows, seed, motif }),
  };
}
