import { computeTotals, lineAmount, type CartLine } from "./cart";
import { getProduct } from "./catalog";
import { format, type Piasters } from "./money";

function row(label: string, amount: Piasters): string {
  return `${label.padEnd(20)}${format(amount).padStart(10)}`;
}

export function renderReceipt(lines: CartLine[]): string {
  const out = lines.map((l) => row(`${getProduct(l.sku).name} x${l.qty}`, lineAmount(l)));
  const t = computeTotals(lines);
  out.push(row("Subtotal", t.subtotal));
  out.push(row("VAT 14%", t.vat));
  out.push(row("Total", t.total));
  return out.join("\n");
}
