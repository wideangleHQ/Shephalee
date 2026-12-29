"use client";

import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { addToCart } from "@/lib/cart";
import { CART_EVENT } from "@/lib/wishlist";

// Quick add for product cards. Uses the existing cart server action and header bag-count event.
// Products with options (variantId null) are never given an arbitrary variant: the shopper chooses on the product page.
export default function AddToBag({ title, href, variantId }: { title: string; href: string; variantId: string | null }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = useRef(false); // set synchronously, so a fast double click cannot submit twice

  if (!variantId) {
    return (
      <Link href={href} className="btn sel-add" aria-label={`Choose options for ${title}`}>
        Add to bag
      </Link>
    );
  }

  const add = () => {
    if (busy.current) return;
    busy.current = true;
    start(async () => {
      const res = await addToCart(variantId).finally(() => {
        busy.current = false;
      });
      clearTimeout(timer.current);
      if (res.ok) {
        setState("done");
        setMessage(`${title} added to your bag.`);
        window.dispatchEvent(new Event(CART_EVENT));
        timer.current = setTimeout(() => setState("idle"), 2500);
      } else {
        setState("error");
        setMessage(res.error);
      }
    });
  };

  return (
    <>
      <button type="button" className="btn sel-add" disabled={pending} aria-busy={pending} onClick={add}>
        {pending ? "Adding…" : state === "done" ? "Added" : "Add to bag"}
      </button>
      <span className={`sel-status${state === "error" ? " is-error" : ""}`} role="status">
        {message && state !== "idle" ? message : ""}
      </span>
    </>
  );
}
