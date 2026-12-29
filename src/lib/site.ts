import type { StaticImageData } from "next/image";
import { storeConnected } from "./shopify";

import sareeImg from "@/assets/Categories/Saree.jpg";
import lehengaImg from "@/assets/Categories/Lehenga.jpg";
import nizamiImg from "@/assets/Categories/Nizami suit.jpg";
import conceptImg from "@/assets/Categories/Concept Saree.jpg";
import longCoatImg from "@/assets/Categories/Long Coat.png";
import contemporaryImg from "@/assets/Categories/Contemprorary Fashion.jpg";

// Pages that still live on shephalee.com (verified 2026-10-28): brand story, bespoke/contact forms, journal.
export const LEGACY = "https://shephalee.com";
const legacy = (path: string) => `${LEGACY}${path}`;

export const pages = {
  story: legacy("/about-us"),
  fashionStatement: legacy("/fashion-statement"),
  bespoke: legacy("/bespoke"),
  journal: legacy("/shephalees-world/blogs"),
  contact: legacy("/contact-us"),
};

export const social = {
  instagram: "https://instagram.com/shephaleeofficial",
  facebook: "https://www.facebook.com/shephaleeofficial/",
  pinterest: "https://in.pinterest.com/Shephaleeofficial/",
  whatsapp: "https://wa.me/+917735964445",
};

// Each category is a Shopify collection with this handle. Until the store is connected, links go to the live site.
export type Category = { slug: string; label: string; navLabel: string; img: StaticImageData; pos?: string; legacy: string };
const cat = (id: number, path = "indian-couture") => legacy(`/category/${path}?subcategory=${id}`);
export const categories: Category[] = [
  { slug: "saree", label: "Saree", navLabel: "Sarees", img: sareeImg, pos: "54% 35%", legacy: cat(18) },
  { slug: "lehenga", label: "Lehenga", navLabel: "Lehengas", img: lehengaImg, pos: "50% 30%", legacy: cat(19) },
  { slug: "nizami-suit", label: "Nizami Suit", navLabel: "Nizami Suits", img: nizamiImg, pos: "50% 62%", legacy: cat(20) },
  { slug: "concept-saree", label: "Concept Saree", navLabel: "Concept Sarees", img: conceptImg, pos: "46% 52%", legacy: cat(21) },
  { slug: "long-coat", label: "Long Coat", navLabel: "Long Coats", img: longCoatImg, pos: "38% 20%", legacy: cat(22, "accessories") },
  { slug: "contemporary-fashion", label: "Contemporary Fashion", navLabel: "Contemporary Fashion", img: contemporaryImg, pos: "52% 24%", legacy: cat(23) },
];

// Collection names on the live site, used only until the store supplies its own collections.
export const legacyCollections = [
  { title: "Aurora", handle: "aurora" },
  { title: "Time's Fashion Week", handle: "times-fashion-week" },
  { title: "Enore", handle: "enore" },
  { title: "Bahaar", handle: "bahaar" },
  { title: "Avyanna", handle: "avyanna" },
  { title: "Dubai Fashion Show", handle: "dubai-fashion-show" },
];

// Shop page categories: Shopify collection handles in browsing order. `type` is the Shopify product type used to
// scope a text search. Nizami Suits sits under Suits and is never a top-level category.
export type ShopCategory = { id: string; label: string; type?: string; parent?: string };
export const shopCategories: ShopCategory[] = [
  { id: "saree", label: "Sarees", type: "Saree" },
  { id: "suits", label: "Suits", type: "Suit" },
  { id: "nizami-suit", label: "Nizami Suits", type: "Suit", parent: "suits" },
  { id: "co-ord-sets", label: "Co-ord Sets", type: "Co-ord Set" },
  { id: "lehenga", label: "Lehengas", type: "Lehenga" },
];
const shopIds = new Set(shopCategories.map((c) => c.id));

// Store collections that are categories or merchandising lists, not editorial collections.
export const SPECIAL_HANDLES = new Set(["all", "frontpage", "homepage", "signature", ...categories.map((c) => c.slug), ...shopIds]);
export const HOMEPAGE_COLLECTION = "homepage";
export const SIGNATURE_COLLECTION = "signature";

export const href = {
  shop: () => (storeConnected ? "/shop" : legacy("/category/indian-couture")),
  // Categories the Shop page carries open there; the rest keep their own category page.
  category: (c: Category) => (storeConnected ? (shopIds.has(c.slug) ? `/shop?cat=${c.slug}` : `/category/${c.slug}`) : c.legacy),
  shopCategory: (id: string) =>
    storeConnected ? `/shop?cat=${id}` : (categories.find((c) => c.slug === id)?.legacy ?? legacy("/category/indian-couture")),
  collections: () => (storeConnected ? "/collections" : legacy("/collections")),
  collection: (handle: string) => (storeConnected ? `/collections/${handle}` : legacy(`/collections/${handle}`)),
  product: (handle: string) => (storeConnected ? `/products/${handle}` : legacy(`/product/${handle}`)),
  bag: () => (storeConnected ? "/bag" : legacy("/cart")),
  wishlist: () => (storeConnected ? "/wishlist" : legacy("/wishlist")),
};
