import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatMoney, priceTier } from "@/lib/price";
import type { Money, ProductSummary } from "@/lib/shopify";
import { href } from "@/lib/site";
import AddToBag from "./AddToBag";
import WishlistButton from "./WishlistButton";

type CardImage = { src: string | StaticImageData; alt: string; width?: number; height?: number };
export type CardData = {
  id?: string; // Shopify product ID; enables the wishlist action
  href: string;
  title: string;
  price: Money;
  compareAt?: Money | null;
  available: boolean;
  image: CardImage | null;
  image2?: CardImage | null;
  /** Single purchasable variant for quick add; null means the shopper must choose options first. */
  variantId?: string | null;
};

export function fromShopify(p: ProductSummary): CardData {
  const img = (i: ProductSummary["images"]["nodes"][number] | undefined): CardImage | null =>
    i ? { src: i.url, alt: i.altText || p.title, width: i.width ?? undefined, height: i.height ?? undefined } : null;
  const compare = p.compareAtPriceRange.minVariantPrice;
  return {
    id: p.id,
    href: href.product(p.handle),
    title: p.title,
    price: p.priceRange.minVariantPrice,
    compareAt: Number(compare.amount) > Number(p.priceRange.minVariantPrice.amount) ? compare : null,
    available: p.availableForSale,
    image: img(p.images.nodes[0]),
    image2: img(p.images.nodes[1]),
    variantId: !p.quick ? undefined : p.quick.nodes.length === 1 && p.quick.nodes[0].availableForSale ? p.quick.nodes[0].id : null,
  };
}

const SIZES = "(min-width: 1280px) 20vw, (min-width: 1024px) 26vw, (min-width: 834px) 31vw, 48vw";

// `children` replaces the default wishlist action (e.g. the wishlist page's own add/remove controls).
export default function ProductCard({
  product: p,
  priority = false,
  quickAdd = false,
  children,
}: {
  product: CardData;
  priority?: boolean;
  quickAdd?: boolean;
  children?: ReactNode;
}) {
  const external = p.href.startsWith("http");
  const Anchor = external ? "a" : Link;
  return (
    <li className="card" data-price-tier={priceTier(Number(p.price.amount))}>
      <Anchor href={p.href} className="card-link">
        <span className={`card-media${p.image2 ? " has-alt" : ""}`}>
          {p.image ? (
            <>
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes={SIZES}
                priority={priority}
                className="card-img"
              />
              {p.image2 && <Image src={p.image2.src} alt="" fill sizes={SIZES} className="card-img card-img-alt" />}
            </>
          ) : (
            <span className="card-noimg">Image coming soon</span>
          )}
        </span>
        <span className="card-title">{p.title}</span>
        <span className="card-price">
          <span>{formatMoney(p.price.amount, p.price.currencyCode)}</span>
          {p.compareAt && (
            <s>
              <span className="sr-only">Original price </span>
              {formatMoney(p.compareAt.amount, p.compareAt.currencyCode)}
            </s>
          )}
        </span>
        {!p.available && <span className="card-stock">Sold out</span>}
      </Anchor>
      {children ?? (p.id && <WishlistButton id={p.id} title={p.title} />)}
      {quickAdd && p.available && p.variantId !== undefined && !external && (
        <AddToBag title={p.title} href={p.href} variantId={p.variantId} />
      )}
    </li>
  );
}

export function ProductGrid({ products, priorityCount = 0, quickAdd = false }: { products: CardData[]; priorityCount?: number; quickAdd?: boolean }) {
  return (
    <ul className="grid">
      {products.map((p, i) => (
        <ProductCard key={p.href} product={p} priority={i < priorityCount} quickAdd={quickAdd} />
      ))}
    </ul>
  );
}
