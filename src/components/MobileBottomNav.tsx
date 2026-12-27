"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CART_EVENT } from "@/lib/wishlist";

type Props = {
  shopHref: string;
  bagHref: string;
  accountHref: string;
  live: boolean;
};

export default function MobileBottomNav({ shopHref, bagHref, accountHref, live }: Props) {
  const pathname = usePathname();
  const [bagCount, setBagCount] = useState<number | null>(null);

  useEffect(() => {
    if (!live) return;
    let cancelled = false;
    const load = () =>
      fetch("/api/cart", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : { count: null }))
        .then((d: { count: number | null }) => !cancelled && setBagCount(d.count))
        .catch(() => {});
    load();
    window.addEventListener(CART_EVENT, load);
    return () => {
      cancelled = true;
      window.removeEventListener(CART_EVENT, load);
    };
  }, [live, pathname]);

  const isHome = pathname === "/";
  const isShop = pathname === "/shop" || pathname.startsWith("/category") || pathname.startsWith("/collections") || pathname.startsWith("/products");
  const isBag = pathname === "/bag";

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <Link href="/" className={`mbnav-item${isHome ? " is-active" : ""}`} aria-current={isHome ? "page" : undefined}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 8.5L10 3L17 8.5V16.5H12.5V11.5H7.5V16.5H3V8.5Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="miter" />
        </svg>
        <span>Home</span>
      </Link>

      <Link href={shopHref} className={`mbnav-item${isShop ? " is-active" : ""}`} aria-current={isShop ? "page" : undefined}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.25" />
          <rect x="11.5" y="3" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.25" />
          <rect x="3" y="11.5" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.25" />
          <rect x="11.5" y="11.5" width="5.5" height="5.5" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span>Shop</span>
      </Link>

      <Link
        href={bagHref}
        className={`mbnav-item${isBag ? " is-active" : ""}`}
        aria-current={isBag ? "page" : undefined}
        aria-label={bagCount ? `Cart, ${bagCount} item${bagCount === 1 ? "" : "s"}` : "Cart"}
      >
        <span className="mbnav-icon-wrap">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 6.5H16L17 17H3L4 6.5Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="miter" />
            <path d="M7.25 6.5V5.25C7.25 3.73 8.48 2.5 10 2.5C11.52 2.5 12.75 3.73 12.75 5.25V6.5" stroke="currentColor" strokeWidth="1.25" />
          </svg>
          {bagCount ? <span className="mbnav-badge" aria-hidden="true">{bagCount}</span> : null}
        </span>
        <span>Cart</span>
      </Link>

      <a href={accountHref} className="mbnav-item">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="6.5" r="3" stroke="currentColor" strokeWidth="1.25" />
          <path d="M4 17C4 13.96 6.69 11.75 10 11.75C13.31 11.75 16 13.96 16 17" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span>Account</span>
      </a>
    </nav>
  );
}
