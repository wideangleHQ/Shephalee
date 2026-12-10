"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { addToCart } from "@/lib/cart";
import type { WishlistProduct } from "@/lib/shopify";
import { CART_EVENT, setSaved, useWishlist } from "@/lib/wishlist";
import ProductCard, { fromShopify } from "./ProductCard";

type State = { status: "loading" } | { status: "error" } | { status: "ready"; products: WishlistProduct[] };

export default function WishlistView() {
  const ids = useWishlist();
  const key = ids.join(",");
  const [state, setState] = useState<State>({ status: "loading" });
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!key) return setState({ status: "ready", products: [] });
    setState({ status: "loading" });
    let cancelled = false;
    fetch(`/api/products?ids=${encodeURIComponent(key)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { products: WishlistProduct[] }) => {
        if (cancelled) return;
        // Keep the saved order; drop products the store no longer publishes.
        const byId = new Map(d.products.map((p) => [p.id, p]));
        setState({ status: "ready", products: key.split(",").flatMap((id) => byId.get(id) ?? []) });
      })
      .catch(() => !cancelled && setState({ status: "error" }));
    return () => {
      cancelled = true;
    };
  }, [key]);

  if (state.status === "loading") return <p className="empty" aria-live="polite">Loading your wishlist…</p>;
  if (state.status === "error") return <p className="empty" role="alert">Your wishlist could not be loaded. Please try again shortly.</p>;
  if (!state.products.length)
    return (
      <div className="empty">
        <p>You haven’t saved any pieces yet. Select “Save” on any piece to keep it here.</p>
        <Link href="/shop" className="btn btn-dark">Browse the collection</Link>
      </div>
    );

  return (
    <>
      <p className="listing-count">
        {state.products.length} saved {state.products.length === 1 ? "piece" : "pieces"} · Saved on this device; saving does not reserve stock.
      </p>
      <p className="purchase-status" role="status">{message}</p>
      <ul className="grid">
        {state.products.map((p) => {
          const single = p.variants.nodes.length === 1 ? p.variants.nodes[0] : null;
          return (
            <ProductCard key={p.id} product={{ ...fromShopify(p), href: `/products/${p.handle}` }}>
              <div className="card-actions">
                {single?.availableForSale ? (
                  <button
                    type="button"
                    className="btn"
                    disabled={pending}
                    onClick={() =>
                      start(async () => {
                        const res = await addToCart(single.id);
                        setMessage(res.ok ? `${p.title} added to your bag.` : res.error);
                        if (res.ok) window.dispatchEvent(new Event(CART_EVENT));
                      })
                    }
                  >
                    Add to bag
                  </button>
                ) : p.availableForSale ? (
                  <Link href={`/products/${p.handle}`} className="btn">Choose options</Link>
                ) : null}
                <button type="button" className="line-remove" onClick={() => setSaved(p.id, false)}>Remove</button>
              </div>
            </ProductCard>
          );
        })}
      </ul>
    </>
  );
}
