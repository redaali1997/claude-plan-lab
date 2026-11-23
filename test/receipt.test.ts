import { describe, expect, it } from "vitest";
import { computeTotals } from "../src/cart";
import { renderReceipt } from "../src/receipt";

describe("receipt (existing behaviour)", () => {
  it("sums line amounts into the subtotal", () => {
    const t = computeTotals([{ sku: "CLEAN", qty: 1 }, { sku: "USBC", qty: 2 }]);
    expect(t.subtotal).toBe(70998);
  });

  it("prints one row per line, then Subtotal", () => {
    const r = renderReceipt([{ sku: "CLEAN", qty: 1 }]).split("\n");
    expect(r[0]).toBe("Clean Code x1           450.00");
    expect(r[1]).toBe("Subtotal                450.00");
  });
});
