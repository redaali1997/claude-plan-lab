import { getProduct } from "./catalog";
import { percentOf, type Piasters } from "./money";

export interface CartLine {
  sku: string;
  qty: number;
}

export interface Totals {
  subtotal: Piasters;
  vat: Piasters;
  total: Piasters;
}

/** Egypt VAT, 14%, in basis points. */
export const VAT_BASIS_POINTS = 1400;

export function lineAmount(line: CartLine): Piasters {
  return getProduct(line.sku).price * line.qty;
}

/** VAT for one line, rounded to the piaster (matches the e-invoice system). Books are exempt. */
export function lineVat(line: CartLine): Piasters {
  if (getProduct(line.sku).category === "books") return 0;
  return percentOf(lineAmount(line), VAT_BASIS_POINTS);
}

export function computeTotals(lines: CartLine[]): Totals {
  const subtotal = lines.reduce((sum, l) => sum + lineAmount(l), 0);
  const vat = lines.reduce((sum, l) => sum + lineVat(l), 0);
  return { subtotal, vat, total: subtotal + vat };
}
