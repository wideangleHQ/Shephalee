import { href } from "./site";
import type { Money, SelectionProduct } from "./shopify";

export type SelectionKind = "saree" | "suit" | "coord" | "lehenga";
export type SelectionItem = {
  id: string;
  href: string;
  title: string;
  price: Money;
  image: { url: string; alt: string; width: number | null; height: number | null };
  kind: SelectionKind;
  /** Set only when the product has exactly one purchasable variant; otherwise the shopper must choose options. */
  variantId: string | null;
};

export const SELECTION_TABS: { id: "all" | SelectionKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "saree", label: "Sarees" },
  { id: "suit", label: "Suits" },
  { id: "coord", label: "Co-ord Sets" },
  { id: "lehenga", label: "Lehengas" },
];

const PER_TAB = 8;

// Shopify product types as entered in the catalogue. Anything else (e.g. "Dress") is not shown until classified.
const KIND: Record<string, SelectionKind> = {
  saree: "saree",
  suit: "suit",
  "nizami suit": "suit",
  "co-ord set": "coord",
  "co-ord sets": "coord",
  lehenga: "lehenga",
};

// No medium-price band is approved in the project documents, so none is assumed: set these to apply one.
// SELECTION_PRICE_MIN / SELECTION_PRICE_MAX are inclusive amounts in the store currency.
const num = (v: string | undefined) => (v && Number.isFinite(Number(v)) ? Number(v) : undefined);
const MIN = num(process.env.SELECTION_PRICE_MIN);
const MAX = num(process.env.SELECTION_PRICE_MAX);

export function buildSelection(products: SelectionProduct[]): SelectionItem[] {
  const seenImages = new Set<string>();
  const items: SelectionItem[] = [];
  for (const p of products) {
    const kind = KIND[p.productType.trim().toLowerCase()];
    const image = p.images.nodes[0];
    const price = p.priceRange.minVariantPrice;
    const amount = Number(price.amount);
    if (!kind || !image || !p.availableForSale || !p.description.trim() || !(amount > 0)) continue;
    if ((MIN !== undefined && amount < MIN) || (MAX !== undefined && amount > MAX)) continue;
    if (seenImages.has(image.url)) continue; // identical-looking duplicates
    seenImages.add(image.url);
    const single =
      p.variants.nodes.length === 1 && p.options.every((o) => o.optionValues.length === 1) && p.variants.nodes[0].availableForSale;
    items.push({
      id: p.id,
      href: href.product(p.handle),
      title: p.title,
      price,
      image: { url: image.url, alt: image.altText || p.title, width: image.width, height: image.height },
      kind,
      variantId: single ? p.variants.nodes[0].id : null,
    });
  }
  return limitPerKind(items);
}

// Keep PER_TAB per category so each tab stays short; the client builds "All" by interleaving categories.
function limitPerKind(items: SelectionItem[]): SelectionItem[] {
  const count: Record<string, number> = {};
  return items.filter((i) => (count[i.kind] = (count[i.kind] ?? 0) + 1) <= PER_TAB);
}
