// Homepage imagery and verified brand copy. All photos are SHEPHALEE's own from src/assets.
// `placeholder: true` marks a photo standing in until the real one for that slot is supplied.
// Category photos live with the categories in site.ts.
import type { StaticImageData } from "next/image";
import type { CardData } from "@/components/ProductCard";
import { categories, href, LEGACY } from "./site";

import heroDesktop1 from "@/assets/Hero Banner/Hero-Background-1.png";
import heroDesktop2 from "@/assets/Hero Banner/Hero-Background-2.png";
import heroDesktop3 from "@/assets/Hero Banner/Hero-Background-3.png";
import heroDesktop4 from "@/assets/Hero Banner/Hero-Background-4.png";
import heroMobile1 from "@/assets/Hero Banner/Shephalee-Hero-Mobile-1.png";
import heroMobile2 from "@/assets/Hero Banner/Shephalee-Hero-Mobile 2.png";
import heroMobile3 from "@/assets/Hero Banner/Shephalee-Hero-Mobile 3.png";
import heroMobile4 from "@/assets/Hero Banner/Shephalee-Hero-Mobile 4.png";
import storeImg from "@/assets/Store/Store Image.webp";
import sareeImg from "@/assets/Categories/Saree.jpg";
import craftFeatureImg from "@/assets/Website Images/Art behind creation/DSC07048.JPG";
import vivahImg from "@/assets/Website Images/Event specific/vivah.jpg";
import upharImg from "@/assets/Website Images/Event specific/uphar.jpg";
import virasatImg from "@/assets/Website Images/Event specific/virasat.jpg";
import utsavImg from "@/assets/Website Images/Event specific/utsav.png";
import ivoryTribalImg from "@/assets/Website Images/Featured products/DSC02868 copy.jpg";
import maroonPattachitraImg from "@/assets/Website Images/Featured products/Untitled Capture0245_result.jpg";
import lehengaPrimaryImg from "@/assets/Website Images/Lehenga/DSC03311 copy.jpg";
import lehengaSecondaryImg from "@/assets/Website Images/Lehenga/DSC03173 copy.jpg";

export type Photo = { img: StaticImageData; alt: string; pos?: string; placeholder?: boolean };
export type HeroSlide = {
  id: string;
  desktop: StaticImageData;
  mobile: StaticImageData;
  alt: string;
  href: string;
  ctaLabel: string;
  desktopPos?: string;
  mobilePos?: string;
};

const sareeCat = categories.find((c) => c.slug === "saree")!;
const lehengaCat = categories.find((c) => c.slug === "lehenga")!;
const nizamiCat = categories.find((c) => c.slug === "nizami-suit")!;

export type WorldCollection = {
  id: string;
  name: string;
  script: string;
  subtitle: string;
  cta: string;
  href: string;
  img: StaticImageData;
  alt: string;
  pos: string;
};

export const worldCollections: WorldCollection[] = [
  {
    id: "vivaha",
    name: "VIVĀHA",
    script: "विवाह",
    subtitle: "For the moments that become a lifetime.",
    cta: "Discover Vivāha",
    href: href.category(lehengaCat),
    img: vivahImg,
    alt: "Vivāha — The Wedding Collection featuring handwoven silk lehenga",
    pos: "50% 20%",
  },
  {
    id: "uphar",
    name: "UPHĀR",
    script: "उपहार",
    subtitle: "A beautiful gesture, woven with meaning.",
    cta: "Discover Uphār",
    href: href.shop(),
    img: upharImg,
    alt: "Uphār — The Art of Gifting featuring luminous tissue silk saree",
    pos: "50% 25%",
  },
  {
    id: "virasat",
    name: "VIRĀSAT",
    script: "विरासत",
    subtitle: "Tradition, treasured beyond generations.",
    cta: "Discover Virāsat",
    href: href.category(sareeCat),
    img: virasatImg,
    alt: "Virāsat — The Heirloom Collection featuring pure handwoven silk",
    pos: "50% 22%",
  },
  {
    id: "utsav",
    name: "UTSAV",
    script: "उत्सव",
    subtitle: "For every occasion worth celebrating.",
    cta: "Discover Utsav",
    href: href.category(nizamiCat),
    img: utsavImg,
    alt: "Utsav — The Celebration Collection featuring patterned Nizami suit",
    pos: "50% 20%",
  },
];

export const heroSlides: HeroSlide[] = [
  {
    id: "elegance-woven-in-time",
    desktop: heroDesktop1,
    mobile: heroMobile1,
    alt: "Elegance, Woven in Time — three women draped in handwoven crimson and gold silk sarees",
    href: href.category(sareeCat),
    ctaLabel: "Explore",
    desktopPos: "50% 45%",
    mobilePos: "50% 35%",
  },
  {
    id: "nature-woven-in-elegance",
    desktop: heroDesktop2,
    mobile: heroMobile2,
    alt: "Nature, Woven in Elegance — woman draped in a rose-terracotta pure Tussar silk saree",
    href: href.category(sareeCat),
    ctaLabel: "Explore",
    desktopPos: "55% 40%",
    mobilePos: "50% 35%",
  },
  {
    id: "art-of-timeless-heritage",
    desktop: heroDesktop3,
    mobile: heroMobile3,
    alt: "The Art of Timeless Heritage — woman in an olive and gold handwoven silk lehenga on sandstone steps",
    href: href.category(lehengaCat),
    ctaLabel: "Explore",
    desktopPos: "55% 35%",
    mobilePos: "50% 30%",
  },
  {
    id: "beauty-of-becoming",
    desktop: heroDesktop4,
    mobile: heroMobile4,
    alt: "The Beauty of Becoming — woman in an ivory and gold handwoven silk saree",
    href: href.category(sareeCat),
    ctaLabel: "Explore",
    desktopPos: "55% 40%",
    mobilePos: "50% 35%",
  },
];

export const campaign: Record<"feature", Photo> = {
  feature: { img: sareeImg, alt: "A woman draped in a handwoven green and crimson silk saree", pos: "50% 30%" },
};

export const editorial: Record<"craft" | "house" | "connect", Photo> = {
  craft: { img: craftFeatureImg, alt: "Woman in a magenta and black handwoven ikat lehenga creation", pos: "50% 25%" },
  house: { img: storeImg, alt: "The house of Shephalee boutique", pos: "50% 50%" },
  connect: { img: virasatImg, alt: "A woman in a magenta and blue pure silk saree", pos: "50% 25%" },
};

// Used until the store supplies collections. Descriptions appear only where one has been verified.
export const featuredCollections: { handle: string; title: string; description?: string; photo: Photo }[] = [
  {
    handle: "times-fashion-week",
    title: "Time's Fashion Week",
    description: "Shephalee unveiled its designer lehengas and concept sarees at Time's Fashion Week in Delhi.",
    photo: { img: lehengaSecondaryImg, alt: "A model in a handwoven grey and ochre tribal-motif lehenga" },
  },
  {
    handle: "aurora",
    title: "Aurora",
    photo: { img: ivoryTribalImg, alt: "Ivory tribal pattern pure silk saree", pos: "50% 25%", placeholder: true },
  },
];

export const latestEditProducts = [
  {
    href: href.category(sareeCat),
    title: "Ivory Tribal Pattern Silk Saree",
    detail: "Handwoven Silk Saree",
    available: true,
    image: { src: ivoryTribalImg, alt: "Ivory Tribal Pattern Silk Saree" },
  },
  {
    href: href.category(sareeCat),
    title: "Maroon Pattachitra Art Ivory Tussar Silk",
    detail: "Hand-Painted Tussar Silk",
    available: true,
    image: { src: maroonPattachitraImg, alt: "Maroon Pattachitra Art Ivory Tussar Silk" },
  },
];

// Used until the store is connected: products, prices and stock as listed on shephalee.com (2026-10-28).
const inr = (amount: number) => ({ amount: String(amount), currencyCode: "INR" });
export const legacyProducts: CardData[] = [
  { title: "Tangerine touch pastel pink designer pure silk", slug: "tangerine-touch-pastel-pink-designer-pure-silk-shems294", img: ivoryTribalImg, mrp: 60700, price: 54600 },
  { title: "Shephalee tangerine touch polka dot designer pure silk saree", slug: "shephalee-tangerine-touch-polka-dot-designer-pure-silk-saree-shems295", img: maroonPattachitraImg, mrp: 60700, price: 54600 },
  { title: "Shephalee Magenta Touch Golden Pure Silk", slug: "shephalee-magenta-touch-golden-pure-silk-shems237", img: lehengaPrimaryImg, mrp: 76100, price: 68460, soldOut: true },
  { title: "Vibrant polka touch gleaming tangerine tissue silk", slug: "vibrant-polka-touch-gleaming-tangerine-tissue-silk-sheti018", img: upharImg, mrp: 60700, price: 54600 },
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
