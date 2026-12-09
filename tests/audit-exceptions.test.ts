import assert from "node:assert/strict";
import test from "node:test";

import { splitKnownExceptions } from "../scripts/audit-exceptions.mjs";

const stageNumber = '.case-story__stages > .case-story__stage[data-case-stage="true"]:nth-child(1) > span';
const finding = (tag: string, targets: string[], id = "color-contrast") =>
  ({ tag, id, impact: "serious", nodes: targets.map((target) => ({ target })) });

test("the mid-fade stage number at 768px is a documented exception", () => {
  const { violations, known } = splitKnownExceptions([finding("home 768 no-preference", [stageNumber])]);
  assert.equal(violations.length, 0);
  assert.equal(known.length, 1);
});

test("another element in the same finding still blocks", () => {
  const { violations, known } = splitKnownExceptions([finding("home 768 no-preference", [stageNumber, ".hero p"])]);
  assert.deepEqual(violations[0].nodes.map((node) => node.target), [".hero p"]);
  assert.deepEqual(known[0].nodes.map((node) => node.target), [stageNumber]);
});

test("the exception does not cover other widths, reduced motion, pages, rules or stage text", () => {
  const others = [
    finding("home 1440 no-preference", [stageNumber]),
    finding("home 768 reduce", [stageNumber]),
    finding("about 768 no-preference", [stageNumber]),
    finding("home 768 no-preference", [stageNumber], "link-name"),
    finding("home 768 no-preference", [stageNumber.replace("> span", "> p")]),
    finding("home 768 no-preference", [stageNumber.replace("> span", "> a > span")]),
  ];
  const { violations, known } = splitKnownExceptions(others);
  assert.equal(violations.length, others.length);
  assert.equal(known.length, 0);
});
