"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { addToCart } from "@/lib/cart";
import { formatMoney, priceTier } from "@/lib/price";
import type { Money, Variant } from "@/lib/shopify";
import { CART_EVENT } from "@/lib/wishlist";
import WishlistButton from "./WishlistButton";

type Option = { name: string; optionValues: { name: string }[] };

const matches = (v: Variant, sel: Record<string, string>) =>
  Object.entries(sel).every(([name, value]) => v.selectedOptions.some((o) => o.name === name && o.value === value));

export default function ProductPurchase({
  productId,
  title,
  options,
  variants,
  fromPrice,
}: {
  productId: string;
  title: string;
  options: Option[];
  variants: Variant[];
  fromPrice: Money;
}) {
  // Single "Default Title" variants have nothing to choose. Otherwise every option must be chosen explicitly.
  const choosable = options.filter((o) => !(o.optionValues.length === 1 && variants.length === 1));
  const [selection, setSelection] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.filter((o) => !choosable.includes(o)).map((o) => [o.name, o.optionValues[0].name])),
  );
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, start] = useTransition();

  const complete = options.every((o) => selection[o.name]);
  const variant = useMemo(() => (complete ? variants.find((v) => matches(v, selection)) : undefined), [complete, variants, selection]);
  const price = variant?.price ?? fromPrice;
  const compare = variant?.compareAtPrice ?? null;
  const missing = choosable.find((o) => !selection[o.name]);
  const available = variant?.availableForSale ?? false;
  const fromLabel = !variant && new Set(variants.map((v) => v.price.amount)).size > 1;

  const add = () =>
    variant &&
    start(async () => {
      const res = await addToCart(variant.id);
      setStatus(res.ok ? { ok: true, message: "Added to your bag." } : { ok: false, message: res.error });
      if (res.ok) window.dispatchEvent(new Event(CART_EVENT));
    });

  return (
    <div className="purchase" data-price-tier={priceTier(Number(price.amount))}>
      <p className="pdp-price">
        {fromLabel && <span className="pdp-from">From </span>}
        {formatMoney(price.amount, price.currencyCode)}
        {compare && Number(compare.amount) > Number(price.amount) && (
          <s>
            <span className="sr-only">Original price </span>
            {formatMoney(compare.amount, compare.currencyCode)}
          </s>
        )}
      </p>
      <p className="pdp-tax">Shipping and taxes are calculated at checkout.</p>

      {choosable.map((o) => (
        <fieldset key={o.name} className="option">
          <legend>
            {o.name}
            {selection[o.name] && <span className="option-value">: {selection[o.name]}</span>}
          </legend>
          <div className="option-values">
            {o.optionValues.map(({ name }) => {
              const possible = variants.some((v) => v.availableForSale && matches(v, { ...selection, [o.name]: name }));
              return (
                <button
                  key={name}
                  type="button"
                  className={`option-btn${possible ? "" : " is-unavailable"}`}
                  aria-pressed={selection[o.name] === name}
                  onClick={() => {
                    setSelection((s) => ({ ...s, [o.name]: name }));
                    setStatus(null);
                  }}
                >
                  {name}
                  {!possible && <span className="sr-only"> (unavailable)</span>}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="purchase-actions">
        <button
          type="button"
          className="btn btn-dark btn-wide"
          disabled={!variant || !available || pending}
          onClick={add}
          aria-describedby="purchase-status"
        >
          {pending ? "Adding…" : missing ? `Select ${missing.name.toLowerCase()}` : !variant || !available ? "Sold out" : "Add to bag"}
        </button>
        <WishlistButton id={productId} title={title} className="btn btn-wide wish-wide" />
      </div>
      <p id="purchase-status" className={`purchase-status${status && !status.ok ? " is-error" : ""}`} role="status">
        {status?.message}
        {status?.ok && (
          <>
            {" "}
            <Link href="/bag">View bag</Link>
          </>
        )}
      </p>
    </div>
  );
}
