import test from "node:test";
import assert from "node:assert/strict";

import { WEAVE_GOALS, getWorkshop } from "../index.ts";

const ids = ["confucius", "napoleon", "dufu", "ibnbattuta"];

test("four text workshops exist and are fully bilingual", () => {
  for (const id of ids) {
    const workshop = getWorkshop(id);
    assert.ok(workshop, id);
    assert.equal(workshop.personaId, id);
    assert.ok(workshop.steps.length >= 2, `${id} needs at least two decisions`);
    for (const field of [workshop.title, workshop.objective, workshop.framing, workshop.finale.title, workshop.finale.takeaway, workshop.finale.reflection]) {
      assert.ok(field.zh.length > 0 && field.en.length > 0, `${id} bilingual field`);
    }
    for (const step of workshop.steps) {
      assert.ok(step.options.length >= 2, `${id}/${step.id} options`);
      assert.ok(step.prompt.zh && step.prompt.en);
      const optionIds = new Set();
      for (const option of step.options) {
        assert.ok(!optionIds.has(option.id), `${id}/${step.id} duplicate option`);
        optionIds.add(option.id);
        for (const field of [option.label, option.reaction, option.note]) {
          assert.ok(field.zh.length > 0 && field.en.length > 0, `${id}/${option.id} bilingual`);
        }
      }
    }
  }
});

test("poetry workshop yields four assembled lines for any playthrough", () => {
  const workshop = getWorkshop("dufu");
  for (const step of workshop.steps) {
    for (const option of step.options) {
      assert.ok(option.fragment?.zh && option.fragment?.en, `${option.id} needs verse`);
    }
  }
  const order = ["scene", "image", "mood"];
  const chosen = workshop.steps.map((step) => ({ step, option: step.options[0] }));
  const poem = order
    .map((id) => chosen.find((answer) => answer.step.id === id)?.option.fragment.zh)
    .filter(Boolean)
    .join("\n");
  assert.equal(poem.split("\n").length, 4);
  assert.ok(workshop.finale.takeaway.zh.includes("拟作"), "pastiche must be labelled");
});

test("weaving goals are reachable with the existing controls", () => {
  assert.equal(WEAVE_GOALS.ada.target.motif, "lozenge");
  assert.ok(WEAVE_GOALS.ada.target.warp >= 12 && WEAVE_GOALS.ada.target.warp <= 32);
  assert.ok(WEAVE_GOALS.ada.target.weft >= 12 && WEAVE_GOALS.ada.target.weft <= 32);
  assert.equal(WEAVE_GOALS.artisan.target.palette, "cinnabar");
  for (const goal of Object.values(WEAVE_GOALS)) {
    for (const field of [goal.title, goal.objective, goal.success]) {
      assert.ok(field.zh && field.en);
    }
  }
});
