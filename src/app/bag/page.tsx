import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import BagLineControls from "@/components/BagLineControls";
import { checkout, getCart } from "@/lib/cart";
import { formatMoney } from "@/lib/price";
import { storeConnected } from "@/lib/shopify";
import { href, pages } from "@/lib/site";

export const metadata: Metadata = { title: "Bag — SHEPHALEE", robots: { index: false } };

export default async function BagPage({ searchParams }: { searchParams: Promise<{ unavailable?: string }> }) {
  if (!storeConnected) redirect(href.bag());
  const [cart, sp] = await Promise.all([getCart(), searchParams]);
  const lines = cart?.lines.nodes ?? [];
  const unavailable = lines.filter((l) => !l.merchandise.availableForSale);

  if (!cart || lines.length === 0) {
    return (
      <div className="page">
        <header className="page-head">
          <h1 className="page-title">Your bag</h1>
        </header>
        <div className="empty">
          <p>Your bag is empty.</p>
          <Link href="/shop" className="btn btn-dark">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">Your bag</h1>
      </header>
      {(unavailable.length > 0 || sp.unavailable) && (
        <p className="notice" role="alert">
          {unavailable.length > 0
            ? "Some pieces in your bag are no longer available. Remove them to continue to checkout."
            : "Your bag changed. Please review it before checkout."}
        </p>
      )}
      <div className="bag">
        <ul className="bag-lines">
          {lines.map((l) => {
            const m = l.merchandise;
            const img = m.image ?? m.product.featuredImage;
            const options = m.selectedOptions.filter((o) => o.value !== "Default Title");
            return (
              <li key={l.id} className={`bag-line${m.availableForSale ? "" : " is-unavailable"}`}>
                <Link href={`/products/${m.product.handle}`} className="bag-img">
                  {img && <Image src={img.url} alt={img.altText || m.product.title} width={180} height={240} className="cover" />}
                </Link>
                <div className="bag-info">
                  <Link href={`/products/${m.product.handle}`} className="bag-title">{m.product.title}</Link>
                  {options.length > 0 && (
                    <p className="bag-meta">{options.map((o) => `${o.name}: ${o.value}`).join(" · ")}</p>
                  )}
                  <p className="bag-meta">{formatMoney(l.cost.amountPerQuantity.amount, l.cost.amountPerQuantity.currencyCode)} each</p>
                  {!m.availableForSale && <p className="bag-warn">No longer available</p>}
                  <BagLineControls lineId={l.id} quantity={l.quantity} title={m.product.title} available={m.availableForSale} />
                </div>
                <p className="bag-total">{formatMoney(l.cost.totalAmount.amount, l.cost.totalAmount.currencyCode)}</p>
              </li>
            );
          })}
        </ul>

        <aside className="summary" aria-labelledby="summary-title">
          <h2 id="summary-title" className="label">Order summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{formatMoney(cart.cost.subtotalAmount.amount, cart.cost.subtotalAmount.currencyCode)}</dd>
            </div>
          </dl>
          <p className="summary-note">Shipping, taxes and any discounts are calculated at checkout.</p>
          <form action={checkout}>
            <button type="submit" className="btn btn-dark btn-wide" disabled={unavailable.length > 0}>
              Checkout
            </button>
          </form>
          <Link href="/shop" className="summary-link">Continue shopping</Link>
          <p className="summary-note">Need help? <a href={pages.contact}>Contact us</a></p>
        </aside>
      </div>
    </div>
  );
}
