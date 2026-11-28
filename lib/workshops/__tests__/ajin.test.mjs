import test from "node:test";
import assert from "node:assert/strict";

import { AJIN_FINALE, AJIN_PALETTES, COMMISSIONS, commissionStatus } from "../ajin.ts";

test("three commissions, each fully bilingual and solvable", () => {
  assert.equal(COMMISSIONS.length, 3);
  const paletteIds = new Set(AJIN_PALETTES.map((item) => item.id));
  const motifs = new Set(["cloud", "lozenge", "bird", "wave", "star"]);
  for (const commission of COMMISSIONS) {
    for (const field of [commission.customer, commission.request, commission.hint, commission.delight, commission.note]) {
      assert.ok(field.zh.length > 0 && field.en.length > 0, commission.id);
    }
    assert.ok(motifs.has(commission.want.motif), commission.id);
    assert.ok(paletteIds.has(commission.want.palette), commission.id);
    const wanted = commissionStatus(commission, commission.want.motif, commission.want.palette);
    assert.deepEqual(wanted, { motifOk: true, paletteOk: true, ready: true });
  }
});

test("a wrong motif or colour never counts as ready", () => {
  const commission = COMMISSIONS[0];
  assert.equal(commissionStatus(commission, "bird", commission.want.palette).ready, false);
  assert.equal(commissionStatus(commission, commission.want.motif, "ink").ready, false);
  assert.equal(commissionStatus(commission, "bird", "ink").ready, false);
});

test("the finale names the fictional framing and stays bilingual", () => {
  assert.ok(AJIN_FINALE.takeaway.zh.includes("虚构"));
  assert.ok(AJIN_FINALE.takeaway.en.includes("fictional"));
  assert.ok(AJIN_FINALE.title.zh && AJIN_FINALE.title.en);
});
