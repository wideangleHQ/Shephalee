import type { Metadata } from "next";
import { redirect } from "next/navigation";
import WishlistView from "@/components/WishlistView";
import { storeConnected } from "@/lib/shopify";
import { href } from "@/lib/site";

export const metadata: Metadata = { title: "Wishlist — SHEPHALEE", robots: { index: false } };

export default function WishlistPage() {
  if (!storeConnected) redirect(href.wishlist());
  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">Wishlist</h1>
      </header>
      <WishlistView />
    </div>
  );
}
