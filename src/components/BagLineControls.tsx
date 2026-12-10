"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { removeLine, updateLine, type CartResult } from "@/lib/cart";
import { CART_EVENT } from "@/lib/wishlist";

export default function BagLineControls({ lineId, quantity, title, available }: { lineId: string; quantity: number; title: string; available: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const run = (action: () => Promise<CartResult>) =>
    start(async () => {
      const res = await action();
      setError(res.ok ? null : res.error);
      window.dispatchEvent(new Event(CART_EVENT));
      router.refresh();
    });

  return (
    <div className="line-controls" aria-busy={pending}>
      <div className="qty" role="group" aria-label={`Quantity of ${title}`}>
        <button type="button" onClick={() => run(() => updateLine(lineId, quantity - 1))} disabled={pending} aria-label="Decrease quantity">−</button>
        <span aria-live="polite">{quantity}</span>
        <button
          type="button"
          onClick={() => run(() => updateLine(lineId, quantity + 1))}
          disabled={pending || !available || quantity >= 10}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button type="button" className="line-remove" onClick={() => run(() => removeLine(lineId))} disabled={pending}>
        Remove
      </button>
      {error && <p className="line-error" role="alert">{error}</p>}
    </div>
  );
}
