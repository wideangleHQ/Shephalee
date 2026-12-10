"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { storefront, StoreError, type Money, type ShopImage } from "./shopify";

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money; amountPerQuantity: Money };
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    price: Money;
    selectedOptions: { name: string; value: string }[];
    image: ShopImage | null;
    product: { handle: string; title: string; featuredImage: ShopImage | null };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: { nodes: CartLine[] };
};

const CART = `
  id checkoutUrl totalQuantity
  cost { subtotalAmount { amount currencyCode } }
  lines(first: 100) {
    nodes {
      id quantity
      cost { totalAmount { amount currencyCode } amountPerQuantity { amount currencyCode } }
      merchandise {
        ... on ProductVariant {
          id title availableForSale
          price { amount currencyCode }
          selectedOptions { name value }
          image { url altText width height }
          product { handle title featuredImage { url altText width height } }
        }
      }
    }
  }
`;

const COOKIE = "shp_cart";
const MAX_QTY = 10;

type UserErrors = { userErrors: { message: string }[] };
export type CartResult = { ok: true; count: number } | { ok: false; error: string };

async function saveCartId(id: string) {
  (await cookies()).set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

// Prices and availability come back live from Shopify on every read, so the bag always revalidates them.
export async function getCart(): Promise<Cart | null> {
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return null;
  const data = await storefront<{ cart: Cart | null }>(`query($id: ID!) { cart(id: $id) { ${CART} } }`, { id }, { live: true });
  return data.cart;
}

async function mutate(op: string, payloadKey: string, variables: Record<string, unknown>): Promise<CartResult> {
  try {
    const data = await storefront<Record<string, UserErrors & { cart: Cart | null }>>(op, variables, { live: true });
    const payload = data[payloadKey];
    if (payload.userErrors.length || !payload.cart) {
      return { ok: false, error: payload.userErrors[0]?.message ?? "Your bag could not be updated." };
    }
    await saveCartId(payload.cart.id);
    revalidatePath("/bag");
    return { ok: true, count: payload.cart.totalQuantity };
  } catch (e) {
    return { ok: false, error: e instanceof StoreError ? e.message : "Your bag could not be updated." };
  }
}

export async function addToCart(variantId: string, quantity = 1): Promise<CartResult> {
  if (!variantId.startsWith("gid://shopify/ProductVariant/")) return { ok: false, error: "Please choose an option." };
  const qty = Math.min(Math.max(1, Math.floor(quantity)), MAX_QTY);
  const lines = [{ merchandiseId: variantId, quantity: qty }];
  const existing = (await cookies()).get(COOKIE)?.value;
  if (existing) {
    const res = await mutate(
      `mutation($id: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $id, lines: $lines) { cart { ${CART} } userErrors { message } } }`,
      "cartLinesAdd",
      { id: existing, lines },
    );
    if (res.ok) return res;
    // An expired or completed cart falls through to a new one.
  }
  return mutate(
    `mutation($lines: [CartLineInput!]!) { cartCreate(input: { lines: $lines }) { cart { ${CART} } userErrors { message } } }`,
    "cartCreate",
    { lines },
  );
}

export async function updateLine(lineId: string, quantity: number): Promise<CartResult> {
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return { ok: false, error: "Your bag has expired." };
  if (quantity <= 0) return removeLine(lineId);
  return mutate(
    `mutation($id: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $id, lines: $lines) { cart { ${CART} } userErrors { message } } }`,
    "cartLinesUpdate",
    { id, lines: [{ id: lineId, quantity: Math.min(Math.floor(quantity), MAX_QTY) }] },
  );
}

export async function removeLine(lineId: string): Promise<CartResult> {
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return { ok: false, error: "Your bag has expired." };
  return mutate(
    `mutation($id: ID!, $ids: [ID!]!) { cartLinesRemove(cartId: $id, lineIds: $ids) { cart { ${CART} } userErrors { message } } }`,
    "cartLinesRemove",
    { id, ids: [lineId] },
  );
}

// Re-reads the cart right before handing over to Shopify checkout; never proceeds with unavailable items.
export async function checkout(): Promise<void> {
  const cart = await getCart();
  if (!cart || cart.totalQuantity === 0) redirect("/bag");
  if (cart.lines.nodes.some((l) => !l.merchandise.availableForSale)) redirect("/bag?unavailable=1");
  redirect(cart.checkoutUrl);
}
