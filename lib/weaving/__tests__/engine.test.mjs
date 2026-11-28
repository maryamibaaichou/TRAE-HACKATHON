import test from "node:test";
import assert from "node:assert/strict";

import {
  WEAVE_MAX,
  WEAVE_MIN,
  WEAVE_MOTIFS,
  clampWeaveSize,
  generatePattern,
} from "../index.ts";

const palette = { warp: "#1e4a40", weft: "#ece2cf", accent: "#b0843f" };
const base = {
  intention: "给要远行的朋友织一段锦",
  warp: 16,
  weft: 16,
  palette,
  motif: "cloud",
  seed: 20261128,
};

test("same params produce the same cloth", () => {
  const a = generatePattern(base);
  const b = generatePattern(base);
  assert.deepEqual(a, b);
});

test("different seed or intention changes the cloth", () => {
  const a = generatePattern(base);
  const b = generatePattern({ ...base, seed: base.seed + 1 });
  const c = generatePattern({ ...base, intention: "另一句话" });
  assert.notDeepEqual(a.cells, b.cells);
  assert.notDeepEqual(a.cells, c.cells);
});

test("warp and weft clamp to 8–24", () => {
  assert.equal(clampWeaveSize(2), WEAVE_MIN);
  assert.equal(clampWeaveSize(99), WEAVE_MAX);
  const small = generatePattern({ ...base, warp: -4, weft: 100 });
  assert.equal(small.cols, WEAVE_MIN);
  assert.equal(small.rows, WEAVE_MAX);
});

test("cards and lift plan describe the cells", () => {
  for (const motif of WEAVE_MOTIFS) {
    const pattern = generatePattern({ ...base, motif });
    assert.equal(pattern.cards.length, pattern.rows);

    pattern.cards.forEach((card, row) => {
      assert.equal(card.length, pattern.cols);
      assert.equal(
        card,
        pattern.cells[row].map((cell) => (cell !== 0 ? "1" : "0")).join(""),
      );
    });

    const expected = [];
    for (let col = 0; col < pattern.cols; col += 1) {
      if (pattern.cells.some((row) => row[col] !== 0)) expected.push(col);
    }
    assert.deepEqual(pattern.liftPlan, expected);
    assert.deepEqual([...pattern.liftPlan].sort((a, b) => a - b), pattern.liftPlan);
    assert.equal(new Set(pattern.liftPlan).size, pattern.liftPlan.length);
  }
});

test("motifs actually differ from one another", () => {
  const signatures = new Set(
    WEAVE_MOTIFS.map((motif) =>
      generatePattern({ ...base, motif }).cards.join("|"),
    ),
  );
  assert.equal(signatures.size, WEAVE_MOTIFS.length);
});

test("accent thread stays within budget", () => {
  for (const motif of WEAVE_MOTIFS) {
    const pattern = generatePattern({ ...base, motif });
    const total = pattern.cols * pattern.rows;
    const accent = pattern.cells.flat().filter((cell) => cell === 2).length;
    assert.ok(accent <= Math.ceil(total * 0.18), `${motif}: ${accent}/${total}`);
    assert.ok(accent > 0, `${motif} should use the accent thread`);
  }
});

test("inscription is bilingual and derived, never empty", () => {
  const pattern = generatePattern(base);
  assert.ok(pattern.inscription.zh.length > 0);
  assert.ok(pattern.inscription.en.length > 0);
  assert.ok(pattern.inscription.zh.includes("16"));
  assert.notEqual(pattern.inscription.zh, pattern.inscription.en);
});
