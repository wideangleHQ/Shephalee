"use client";

import { setSaved, useWishlist } from "@/lib/wishlist";

export default function WishlistButton({ id, title, className = "wish-btn", icon = false }: { id: string; title: string; className?: string; icon?: boolean }) {
  const saved = useWishlist().includes(id);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
      onClick={() => setSaved(id, !saved)}
    >
      {icon ? (
        <svg width="18" height="18" viewBox="0 0 20 20" fill={saved ? "currentColor" : "none"} aria-hidden="true">
          <path
            d="M10 16.5L3.8 10.6C2.4 9.2 2.4 6.9 3.8 5.5C5.2 4.1 7.4 4.1 8.8 5.5L10 6.7L11.2 5.5C12.6 4.1 14.8 4.1 16.2 5.5C17.6 6.9 17.6 9.2 16.2 10.6L10 16.5Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="miter"
          />
        </svg>
      ) : saved ? "Saved" : "Save"}
    </button>
  );
}
