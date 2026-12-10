// Confirmed business rule (architecture.md §9): Premium is strictly above ₹20,000; exactly ₹20,000 is Regular.
// Premium and Regular share the same product, bag and checkout journey — this only classifies.
export const PREMIUM_THRESHOLD = 20000;

export type PriceTier = "regular" | "premium";

export function priceTier(amount: number): PriceTier {
  return amount > PREMIUM_THRESHOLD ? "premium" : "regular";
}

export function formatMoney(amount: string | number, currencyCode: string): string {
  const n = Number(amount);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}
