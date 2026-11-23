import { getProduct } from "./catalog";
import type { Piasters } from "./money";

export interface CartLine {
  sku: string;
  qty: number;
}

export interface Totals {
  subtotal: Piasters;
  total: Piasters;
}

export function lineAmount(line: CartLine): Piasters {
  return getProduct(line.sku).price * line.qty;
}

export function computeTotals(lines: CartLine[]): Totals {
  const subtotal = lines.reduce((sum, l) => sum + lineAmount(l), 0);
  return { subtotal, total: subtotal };
}
