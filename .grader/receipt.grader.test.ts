import { describe, expect, it } from "vitest";
import { computeTotals } from "../src/cart";
import { renderReceipt } from "../src/receipt";

const row = (label: string, egp: string) => `${label.padEnd(20)}${egp.padStart(10)}`;

describe("VAT grader", () => {
  it("01 one taxed line", () => {
    expect(computeTotals([{ sku: "USBC", qty: 1 }])).toMatchObject({ subtotal: 12999, vat: 1820, total: 14819 });
  });
  it("02 qty multiplies before rounding", () => {
    expect(computeTotals([{ sku: "USBC", qty: 2 }]).vat).toBe(3640);
  });
  it("03 books are exempt", () => {
    expect(computeTotals([{ sku: "CLEAN", qty: 1 }])).toMatchObject({ subtotal: 45000, vat: 0, total: 45000 });
  });
  it("04 food is taxed", () => {
    expect(computeTotals([{ sku: "RICE5", qty: 1 }]).vat).toBe(3010);
  });
  it("05 rounding is per line, not on the subtotal", () => {
    expect(computeTotals([{ sku: "PEN", qty: 1 }, { sku: "CASE", qty: 1 }])).toMatchObject({ subtotal: 2500, vat: 351, total: 2851 });
  });
  it("06 mixed cart", () => {
    expect(computeTotals([{ sku: "CLEAN", qty: 1 }, { sku: "USBC", qty: 2 }])).toMatchObject({ subtotal: 70998, vat: 3640, total: 74638 });
  });
  it("07 VAT row sits between Subtotal and Total", () => {
    const r = renderReceipt([{ sku: "CLEAN", qty: 1 }, { sku: "USBC", qty: 2 }]).split("\n");
    expect(r.slice(-3)).toEqual([row("Subtotal", "709.98"), row("VAT 14%", "36.40"), row("Total", "746.38")]);
  });
  it("08 VAT row shows 0.00 for books only", () => {
    const r = renderReceipt([{ sku: "CLEAN", qty: 1 }]).split("\n");
    expect(r).toContain(row("VAT 14%", "0.00"));
  });
  it("09 empty cart", () => {
    expect(computeTotals([])).toMatchObject({ subtotal: 0, vat: 0, total: 0 });
    expect(renderReceipt([]).split("\n")).toEqual([row("Subtotal", "0.00"), row("VAT 14%", "0.00"), row("Total", "0.00")]);
  });
  it("10 money stays integer piasters", () => {
    const t = computeTotals([{ sku: "HEAD", qty: 3 }, { sku: "PEN", qty: 7 }, { sku: "RICE5", qty: 2 }]);
    expect(Number.isInteger(t.vat) && Number.isInteger(t.total)).toBe(true);
  });
});
