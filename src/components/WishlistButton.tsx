"use client";

import { setSaved, useWishlist } from "@/lib/wishlist";

export default function WishlistButton({ id, title, className = "wish-btn" }: { id: string; title: string; className?: string }) {
  const saved = useWishlist().includes(id);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
      onClick={() => setSaved(id, !saved)}
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}
