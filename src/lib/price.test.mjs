import { test } from "node:test";
import assert from "node:assert/strict";
import { priceTier, formatMoney } from "./price.ts";

test("₹20,000 boundary: exactly 20,000 is Regular, anything above is Premium", () => {
  assert.equal(priceTier(19999.99), "regular");
  assert.equal(priceTier(20000), "regular");
  assert.equal(priceTier(20000.01), "premium");
  assert.equal(priceTier(54600), "premium");
});

test("INR formatting uses Indian grouping and drops .00", () => {
  assert.equal(formatMoney("54600.0", "INR"), "₹54,600");
  assert.equal(formatMoney("125000.5", "INR"), "₹1,25,000.50");
});
