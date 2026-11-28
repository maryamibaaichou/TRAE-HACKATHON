import test from "node:test";
import assert from "node:assert/strict";

import {
  ADA_BUGS,
  ADA_FINALE,
  ADA_GRID,
  ADA_LEVELS,
  ADA_PALETTES,
  ADA_PATTERNS,
  cardFromRows,
  diffRows,
  flipHole,
  sameCard,
} from "../ada.ts";

test("patterns are square binary grids", () => {
  for (const rows of Object.values(ADA_PATTERNS)) {
    assert.equal(rows.length, ADA_GRID);
    for (const row of rows) {
      assert.equal(row.length, ADA_GRID);
      assert.match(row, /^[01]+$/);
    }
  }
  const unique = new Set(Object.values(ADA_PATTERNS).map((rows) => rows.join("")));
  assert.equal(unique.size, Object.keys(ADA_PATTERNS).length);
});

test("flipping a hole is reversible and detected row by row", () => {
  const target = cardFromRows(ADA_PATTERNS.diamond);
  const flipped = flipHole(target, 2, 3);
  assert.equal(sameCard(flipped, target), false);
  assert.deepEqual(diffRows(flipped, target), [3]);
  assert.equal(sameCard(flipHole(flipped, 2, 3), target), true);
});

test("the three bugs are exactly what the player must fix", () => {
  const target = cardFromRows(ADA_PATTERNS.diamond);
  const buggy = ADA_BUGS.reduce((card, [r, c]) => flipHole(card, r, c), target);
  assert.equal(sameCard(buggy, target), false);
  assert.deepEqual(diffRows(buggy, target), [1, 4, 8]);
  const fixed = ADA_BUGS.reduce((card, [r, c]) => flipHole(card, r, c), buggy);
  assert.equal(sameCard(fixed, target), true);
});

test("levels and finale are bilingual, and the target palette exists", () => {
  assert.equal(ADA_LEVELS.length, 3);
  for (const level of ADA_LEVELS) {
    for (const field of [level.title, level.instruction, level.success, level.concept]) {
      assert.ok(field.zh.length > 0 && field.en.length > 0);
    }
  }
  for (const field of [ADA_FINALE.quote, ADA_FINALE.source, ADA_FINALE.takeaway]) {
    assert.ok(field.zh.length > 0 && field.en.length > 0);
  }
  assert.equal(ADA_PALETTES[0].id, "indigo");
  assert.ok(ADA_FINALE.takeaway.en.includes("1843"));
});
