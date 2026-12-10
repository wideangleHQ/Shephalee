// Homepage imagery and verified brand copy. All photos are SHEPHALEE's own from src/assets.
// `placeholder: true` marks a photo standing in until the real one for that slot is supplied.
// Category photos live with the categories in site.ts.
import type { StaticImageData } from "next/image";
import type { CardData } from "@/components/ProductCard";
import { LEGACY } from "./site";

import heroImg from "@/assets/Slideshow/17280265262.jpg";
import candleImg from "@/assets/Slideshow/17280265664.jpg";
import chairImg from "@/assets/Slideshow/17280265653.jpg";
import daybedImg from "@/assets/Slideshow/17280265502.jpg";
import balconyImg from "@/assets/Slideshow/17280265363.jpg";
import purpleImg from "@/assets/Slideshow/17280265835.jpg";
import shems294 from "@/assets/1698834343151.jpg";
import shems295 from "@/assets/1694518900SHEMS295 (1).jpg";
import shems237 from "@/assets/1698313131SHEMS237 (1).jpg";
import sheti018 from "@/assets/1694170411SHETI018 (1).jpg";

export type Photo = { img: StaticImageData; alt: string; pos?: string; placeholder?: boolean };

export const campaign: Record<"hero" | "feature", Photo> = {
  hero: { img: heroImg, alt: "Two women in handwoven silk sarees with gold jewellery, standing in a heritage room", pos: "56% 30%" },
  feature: { img: daybedImg, alt: "A woman reclining on a daybed in an ivory and gold floral silk saree", pos: "40% 20%" },
};

export const editorial: Record<"craft" | "house" | "connect", Photo> = {
  craft: { img: chairImg, alt: "A woman seated in a planter's chair wearing a turquoise and tangerine handwoven silk saree", pos: "56% 50%" },
  house: { img: purpleImg, alt: "A woman in a magenta and black handwoven saree seated in a yellow room", pos: "66% 40%" },
  connect: { img: balconyImg, alt: "Two women laughing on a balcony in violet and apricot silk sarees", pos: "50% 40%" },
};

// Used until the store supplies collections. Descriptions appear only where one has been verified.
export const featuredCollections: { handle: string; title: string; description?: string; photo: Photo }[] = [
  {
    handle: "times-fashion-week",
    title: "Time's Fashion Week",
    description: "Shephalee unveiled its designer lehengas and concept sarees at Time's Fashion Week in Delhi.",
    photo: { img: shems295, alt: "A model walking the Delhi Times Fashion Week runway in an ivory and tangerine saree" },
  },
  {
    handle: "aurora",
    title: "Aurora",
    photo: { img: candleImg, alt: "A woman in an ivory silk saree with a green and maroon border", pos: "52% 40%", placeholder: true },
  },
];

// Used until the store is connected: products, prices and stock as listed on shephalee.com (2026-10-28).
const inr = (amount: number) => ({ amount: String(amount), currencyCode: "INR" });
export const legacyProducts: CardData[] = [
  { title: "Tangerine touch pastel pink designer pure silk", slug: "tangerine-touch-pastel-pink-designer-pure-silk-shems294", img: shems294, mrp: 60700, price: 54600 },
  { title: "Shephalee tangerine touch polka dot designer pure silk saree", slug: "shephalee-tangerine-touch-polka-dot-designer-pure-silk-saree-shems295", img: shems295, mrp: 60700, price: 54600 },
  { title: "Shephalee Magenta Touch Golden Pure Silk", slug: "shephalee-magenta-touch-golden-pure-silk-shems237", img: shems237, mrp: 76100, price: 68460, soldOut: true },
  { title: "Vibrant polka touch gleaming tangerine tissue silk", slug: "vibrant-polka-touch-gleaming-tangerine-tissue-silk-sheti018", img: sheti018, mrp: 60700, price: 54600 },
].map((p) => ({
  href: `${LEGACY}/product/${p.slug}`,
  title: p.title,
  price: inr(p.price),
  compareAt: inr(p.mrp),
  available: !p.soldOut,
  image: { src: p.img, alt: p.title },
}));

// Condensed from the brand's own Fashion Statement page.
export const textiles = [
  { name: "Shephalee Silk", note: "Pure silk with an authentication certificate." },
  { name: "Shephalee Tissue Silk", note: "A rare silk woven by a small group of master weavers." },
  { name: "Shephalee Tussar", note: "An indigenous textile that shares its history with raw silk." },
  { name: "Shephalee Cotton", note: "Breathable, skin-friendly indigenous fabric with detailed motifs." },
];
