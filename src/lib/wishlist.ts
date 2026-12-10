"use client";

import { useMemo, useSyncExternalStore } from "react";

// Guest wishlist kept in this browser (Shopify has no native wishlist). Stores product IDs only;
// names, prices and availability are always fetched live. Saving is not a stock reservation.
const KEY = "shp-wishlist";
const EVENT = "wishlist:change";
const MAX = 50;

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function parse(raw: string): string[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function setSaved(id: string, saved: boolean) {
  const ids = parse(read()).filter((x) => x !== id);
  if (saved) ids.unshift(id);
  try {
    localStorage.setItem(KEY, JSON.stringify(ids.slice(0, MAX)));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENT));
  return true;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useWishlist(): string[] {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => parse(raw), [raw]);
}

export const CART_EVENT = "cart:change";
