import assert from "node:assert/strict";
import test from "node:test";

import { NEGOCIOS_COPY } from "../content/negocios";
import { BUDGET_OPTIONS, WEB_MINIMUM_NOTE } from "../content/solicitud";

test("every plan publishes a starting price", () => {
  for (const plan of NEGOCIOS_COPY.plans.items) {
    assert.match(plan.fromPrice ?? "", /^\$\d{1,3}(\.\d{3})+$/, `${plan.id} needs a COP price`);
  }
});

test("the web minimum note matches the Presencia plan price", () => {
  const presencia = NEGOCIOS_COPY.plans.items.find((plan) => plan.id === "presencia");
  assert.ok(presencia?.fromPrice);
  assert.ok(WEB_MINIMUM_NOTE?.includes(presencia.fromPrice));
});

test("budget ranges use the 12 million ceiling and stable ids", () => {
  const ids = BUDGET_OPTIONS.map((option) => option.id);
  assert.deepEqual(ids, ["menos_2m", "2_5m", "5_12m", "mas_12m", "no_se"]);
});
