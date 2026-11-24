import type { Piasters } from "./money";

export type Category = "food" | "electronics" | "books";

export interface Product {
  sku: string;
  name: string;
  category: Category;
  price: Piasters;
}

export const CATALOG: Record<string, Product> = {
  RICE5: { sku: "RICE5", name: "Rice 5kg", category: "food", price: 21500 },
  USBC: { sku: "USBC", name: "USB cable", category: "electronics", price: 12999 },
  CLEAN: { sku: "CLEAN", name: "Clean Code", category: "books", price: 45000 },
  HEAD: { sku: "HEAD", name: "Headphones", category: "electronics", price: 89950 },
  PEN: { sku: "PEN", name: "Gel pen", category: "electronics", price: 1225 },
  CASE: { sku: "CASE", name: "Phone case", category: "electronics", price: 1275 },
  KETTLE: { sku: "KETTLE", name: "Electric kettle", category: "electronics", price: 150000 },
  PLUG: { sku: "PLUG", name: "Wall plug", category: "electronics", price: 1250 },
  HDMI: { sku: "HDMI", name: "HDMI adapter", category: "electronics", price: 2490 },
};

export function getProduct(sku: string): Product {
  const p = CATALOG[sku];
  if (!p) throw new Error(`Unknown SKU: ${sku}`);
  return p;
}
