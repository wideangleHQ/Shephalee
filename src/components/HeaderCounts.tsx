"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CART_EVENT, useWishlist } from "@/lib/wishlist";

// Live wishlist and bag counts. Rendered client-side so catalogue pages stay statically cacheable.
export default function HeaderCounts({ accountHref, wishlistHref, bagHref, live }: { accountHref: string; wishlistHref: string; bagHref: string; live: boolean }) {
  const saved = useWishlist().length;
  const [bag, setBag] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!live) return;
    let cancelled = false;
    const load = () =>
      fetch("/api/cart", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : { count: null }))
        .then((d: { count: number | null }) => !cancelled && setBag(d.count))
        .catch(() => {});
    load();
    window.addEventListener(CART_EVENT, load);
    return () => {
      cancelled = true;
      window.removeEventListener(CART_EVENT, load);
    };
  }, [live, pathname]);

  return (
    <ul className="header-utility" aria-label="Utility navigation">
      <li className="hide-md">
        <Link href="/search">Search</Link>
      </li>
      <li className="hide-md">
        <a href={accountHref}>Account</a>
      </li>
      <li className="hide-md">
        <Link href={wishlistHref} aria-label={live && saved ? `Wishlist, ${saved} saved` : "Wishlist"}>
          Wishlist{live && saved > 0 && <span className="count" aria-hidden="true">{saved}</span>}
        </Link>
      </li>
      <li>
        <Link href={bagHref} aria-label={bag ? `Bag, ${bag} item${bag === 1 ? "" : "s"}` : "Bag"}>
          Bag{bag ? <span className="count" aria-hidden="true">{bag}</span> : null}
        </Link>
      </li>
    </ul>
  );
}
