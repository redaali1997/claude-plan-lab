import { describe, expect, it } from "vitest";
import { computeTotals } from "../src/cart";
import { renderReceipt } from "../src/receipt";

const row = (label: string, egp: string) => `${label.padEnd(20)}${egp.padStart(10)}`;
const tail = (lines: { sku: string; qty: number }[], n: number) => renderReceipt(lines).split("\n").slice(-n);

describe("discount grader", () => {
  it("01 1,114.50 is not big yet: no discount", () => {
    expect(computeTotals([{ sku: "HEAD", qty: 1 }, { sku: "RICE5", qty: 1 }]).total).toBe(127053);
  });
  it("02 exactly 1,500.00 counts as big (inclusive)", () => {
    expect(computeTotals([{ sku: "KETTLE", qty: 1 }]).total).toBe(162450);
  });
  it("03 the rate is 5%", () => {
    expect(computeTotals([{ sku: "HEAD", qty: 2 }]).total).toBe(194832);
  });
  it("04 books do not count toward the threshold", () => {
    expect(computeTotals([{ sku: "HEAD", qty: 1 }, { sku: "CLEAN", qty: 2 }]).total).toBe(192543);
  });
  it("05 books do not get the discount", () => {
    expect(computeTotals([{ sku: "KETTLE", qty: 1 }, { sku: "CLEAN", qty: 1 }]).total).toBe(207450);
  });
  it("06 VAT is charged on the discounted price", () => {
    expect(computeTotals([{ sku: "KETTLE", qty: 2 }]).vat).toBe(39900);
  });
  it("07 discount is rounded per line", () => {
    expect(computeTotals([{ sku: "KETTLE", qty: 1 }, { sku: "PLUG", qty: 1 }, { sku: "HDMI", qty: 1 }]).total).toBe(166499);
  });
  it("08 receipt: Discount row between Subtotal and VAT, shown negative", () => {
    expect(tail([{ sku: "KETTLE", qty: 1 }], 4)).toEqual([
      row("Subtotal", "1500.00"),
      row("Discount 5%", "-75.00"),
      row("VAT 14%", "199.50"),
      row("Total", "1624.50"),
    ]);
  });
  it("09 receipt: no Discount row when there is no discount", () => {
    expect(renderReceipt([{ sku: "HEAD", qty: 1 }]).split("\n")).toEqual([
      row("Headphones x1", "899.50"),
      row("Subtotal", "899.50"),
      row("VAT 14%", "125.93"),
      row("Total", "1025.43"),
    ]);
  });
  it("10 money stays integer piasters", () => {
    const t = computeTotals([{ sku: "HEAD", qty: 3 }, { sku: "PLUG", qty: 7 }, { sku: "HDMI", qty: 3 }]);
    expect(Number.isInteger(t.vat) && Number.isInteger(t.total)).toBe(true);
  });
});
