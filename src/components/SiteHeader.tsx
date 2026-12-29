import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import wordmark from "@/assets/Logo Wordmark.png";
import { editorial, featuredCollections, textiles } from "@/lib/homepage";
import { accountUrl, getCollections, storeConnected } from "@/lib/shopify";
import { href, legacyCollections, LEGACY, pages, shopCategories, SPECIAL_HANDLES } from "@/lib/site";
import { HeaderNavWrapper, type MegaMenuData } from "./DesktopMegaNav";
import HeaderCounts from "./HeaderCounts";
import HeaderShell from "./HeaderShell";
import MobileMenu from "./MobileMenu";
import type { NavItem } from "./NavMenu";

async function loadHeaderCollections() {
  if (!storeConnected) return [];
  try {
    return (await getCollections()).filter((c) => !SPECIAL_HANDLES.has(c.handle));
  } catch {
    return [];
  }
}

export default async function SiteHeader() {
  const collections = await loadHeaderCollections();
  const account = accountUrl ?? `${LEGACY}/profile`;

  const collectionList = collections.length
    ? collections.slice(0, 6).map((c) => ({ title: c.title, handle: c.handle }))
    : legacyCollections;

  const firstLiveWithImage = collections.find((c) => c.image);
  const featured = firstLiveWithImage
    ? {
        title: firstLiveWithImage.title,
        description: firstLiveWithImage.description || undefined,
        href: href.collection(firstLiveWithImage.handle),
        photo: {
          src: firstLiveWithImage.image!.url,
          alt: firstLiveWithImage.image!.altText ?? firstLiveWithImage.title,
        },
      }
    : {
        title: featuredCollections[0].title,
        description: featuredCollections[0].description,
        href: href.collection(featuredCollections[0].handle),
        photo: {
          src: featuredCollections[0].photo.img,
          alt: featuredCollections[0].photo.alt,
          pos: featuredCollections[0].photo.pos,
        },
      };

  // Shop menu mirrors the Shop page's categories; Nizami Suits is nested under Suits.
  const shopNav = shopCategories
    .filter((c) => !c.parent)
    .map((c) => ({
      label: c.label,
      href: href.shopCategory(c.id),
      children: shopCategories.filter((s) => s.parent === c.id).map((s) => ({ label: s.label, href: href.shopCategory(s.id) })),
    }));

  const megaData: MegaMenuData = {
    shopCategories: shopNav.map(({ children, ...c }) => (children.length ? { ...c, children } : c)),
    shopCollections: collectionList.map((c) => ({ label: c.title, href: href.collection(c.handle) })),
    shopAllHref: href.shop(),
    collectionsAllHref: href.collections(),
    featuredCollection: featured,
    craftLinks: [
      { label: "Our Fashion Statement", href: pages.fashionStatement },
      { label: "Bespoke Creations", href: pages.bespoke },
    ],
    craftTextiles: textiles,
    craftFeature: {
      heading: "The Art of Rarity",
      copy: "Encounter finest handcrafted fashion statements revealing a whole new dimension of Indian craftsmanship with pride.",
      ctaLabel: "Explore the Craft",
      ctaHref: pages.fashionStatement,
      photo: { src: editorial.craft.img, alt: editorial.craft.alt, pos: editorial.craft.pos },
    },
    consultHref: pages.bespoke,
  };

  const mobileItems: NavItem[] = [
    {
      label: "Shop",
      children: [
        { label: "View All Creations", href: href.shop() },
        ...shopNav.map(({ children, ...c }) => (children.length ? { ...c, sublinks: children } : c)),
      ],
      viewAll: { label: "All Collections", href: href.collections() },
    },
    {
      label: "Craft",
      children: [
        { label: "Our Fashion Statement", href: pages.fashionStatement },
        { label: "Bespoke Creations", href: pages.bespoke },
      ],
    },
    { label: "Consult", href: pages.bespoke },
    {
      label: "Our Story",
      children: [
        { label: "The Shephalee Story", href: pages.story },
        { label: "Our Heritage & Craft", href: pages.fashionStatement },
      ],
    },
    { label: "Journal", href: pages.journal },
    { label: "Visit Us", href: pages.contact },
  ];

  return (
    <HeaderShell>
      <HeaderNavWrapper
        data={megaData}
        leftSlot={
          <MobileMenu
            items={mobileItems}
            search={storeConnected}
            utility={[
              { label: "Search", href: "/search" },
              { label: "Account", href: account },
              { label: "Wishlist", href: href.wishlist() },
              { label: "Contact Us", href: pages.contact },
            ]}
          />
        }
        centerSlot={
          <Link href="/" className="logo" aria-label="SHEPHALEE home">
            <Image src={wordmark} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 180px, 136px" className="logo-wordmark" />
            <Image src={logo} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 200px, 144px" className="logo-full" />
          </Link>
        }
        rightUtilitySlot={
          <HeaderCounts
            accountHref={account}
            wishlistHref={href.wishlist()}
            bagHref={href.bag()}
            live={storeConnected}
          />
        }
      />
    </HeaderShell>
  );
}
