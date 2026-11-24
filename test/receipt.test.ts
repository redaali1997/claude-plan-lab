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

describe("VAT", () => {
  it("is zero for a books-only cart, and the row still prints", () => {
    const lines = [{ sku: "CLEAN", qty: 1 }];
    expect(computeTotals(lines)).toEqual({ subtotal: 45000, vat: 0, total: 45000 });
    const r = renderReceipt(lines).split("\n");
    expect(r[2]).toBe("VAT 14%                   0.00");
    expect(r[3]).toBe("Total                   450.00");
  });

  it("taxes food", () => {
    expect(computeTotals([{ sku: "RICE5", qty: 1 }])).toEqual({ subtotal: 21500, vat: 3010, total: 24510 });
  });

  it("exempts books in a mixed cart", () => {
    const t = computeTotals([{ sku: "CLEAN", qty: 1 }, { sku: "USBC", qty: 2 }]);
    expect(t).toEqual({ subtotal: 70998, vat: 3640, total: 74638 });
  });

  it("rounds per line, not on the subtotal", () => {
    // 171.5 -> 172, 178.5 -> 179; VAT on the 2500 subtotal would be 350
    expect(computeTotals([{ sku: "PEN", qty: 1 }, { sku: "CASE", qty: 1 }]).vat).toBe(351);
  });

  it("taxes the line amount, not each unit", () => {
    // 14% of 2450 = 343 (per unit would be 2 x 172 = 344)
    expect(computeTotals([{ sku: "PEN", qty: 2 }]).vat).toBe(343);
  });

  it("returns integer piasters", () => {
    const t = computeTotals([{ sku: "HEAD", qty: 3 }, { sku: "PEN", qty: 7 }, { sku: "CLEAN", qty: 2 }]);
    for (const v of Object.values(t)) expect(Number.isInteger(v)).toBe(true);
    expect(t.total).toBe(t.subtotal + t.vat);
  });

  it("prints VAT between Subtotal and Total in the same column format", () => {
    const r = renderReceipt([{ sku: "RICE5", qty: 1 }]).split("\n");
    expect(r).toEqual([
      "Rice 5kg x1             215.00",
      "Subtotal                215.00",
      "VAT 14%                  30.10",
      "Total                   245.10",
    ]);
    for (const line of r) expect(line).toHaveLength(30);
  });
});
