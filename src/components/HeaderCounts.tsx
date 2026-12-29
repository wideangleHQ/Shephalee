"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CART_EVENT, useWishlist } from "@/lib/wishlist";

// Live wishlist and bag counts with thin monochrome line icons.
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
        <Link href="/search" className="header-icon-link" aria-label="Search" title="Search">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.25" />
            <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square" />
          </svg>
        </Link>
      </li>
      <li className="hide-md">
        <a href={accountHref} className="header-icon-link" aria-label="Account" title="Account">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.25" />
            <path d="M4 17C4 13.96 6.69 11.75 10 11.75C13.31 11.75 16 13.96 16 17" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        </a>
      </li>
      <li className="hide-md">
        <Link
          href={wishlistHref}
          className="header-icon-link"
          aria-label={live && saved ? `Wishlist, ${saved} saved` : "Wishlist"}
          title="Wishlist"
        >
          <span className="header-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 16.5L3.8 10.6C2.4 9.2 2.4 6.9 3.8 5.5C5.2 4.1 7.4 4.1 8.8 5.5L10 6.7L11.2 5.5C12.6 4.1 14.8 4.1 16.2 5.5C17.6 6.9 17.6 9.2 16.2 10.6L10 16.5Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="miter"
              />
            </svg>
            {live && saved > 0 && <span className="icon-badge" aria-hidden="true">{saved}</span>}
          </span>
        </Link>
      </li>
      <li>
        <Link
          href={bagHref}
          className="header-icon-link"
          aria-label={bag ? `Shopping Bag, ${bag} item${bag === 1 ? "" : "s"}` : "Shopping Bag"}
          title="Shopping Bag"
        >
          <span className="header-icon-wrap">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 6.5H16L17 17H3L4 6.5Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="miter" />
              <path d="M7.25 6.5V5.25C7.25 3.73 8.48 2.5 10 2.5C11.52 2.5 12.75 3.73 12.75 5.25V6.5" stroke="currentColor" strokeWidth="1.25" />
            </svg>
            {bag ? <span key={bag} className="icon-badge" aria-hidden="true">{bag}</span> : null}
          </span>
        </Link>
      </li>
    </ul>
  );
}
