import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import wordmark from "@/assets/Logo Wordmark.png";
import { campaign, editorial, featuredCollections, textiles } from "@/lib/homepage";
import { accountUrl, getArticles, getCollections, storeConnected } from "@/lib/shopify";
import { categories, href, legacyCollections, LEGACY, pages, SPECIAL_HANDLES } from "@/lib/site";
import { HeaderNavWrapper, type MegaMenuData } from "./DesktopMegaNav";
import HeaderCounts from "./HeaderCounts";
import HeaderShell from "./HeaderShell";
import MobileMenu from "./MobileMenu";
import type { NavItem } from "./NavMenu";

async function loadHeaderData() {
  if (!storeConnected) {
    return { collections: [], articles: [] };
  }
  const [collections, articles] = await Promise.all([
    getCollections().catch(() => []),
    getArticles().catch(() => []),
  ]);
  return {
    collections: collections.filter((c) => !SPECIAL_HANDLES.has(c.handle)),
    articles,
  };
}

export default async function SiteHeader() {
  const { collections, articles } = await loadHeaderData();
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

  const saree = categories.find((c) => c.slug === "saree")!;
  const lehenga = categories.find((c) => c.slug === "lehenga")!;
  const nizami = categories.find((c) => c.slug === "nizami-suit")!;
  const concept = categories.find((c) => c.slug === "concept-saree")!;
  const longCoat = categories.find((c) => c.slug === "long-coat")!;

  const megaData: MegaMenuData = {
    shopCategories: [
      { label: saree.navLabel, href: href.category(saree) },
      { label: lehenga.navLabel, href: href.category(lehenga) },
      {
        label: "Suits",
        href: href.category(nizami),
        children: [{ label: nizami.navLabel, href: href.category(nizami) }],
      },
      { label: concept.navLabel, href: href.category(concept) },
      { label: longCoat.navLabel, href: href.category(longCoat) },
    ],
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
    storyLinks: [
      { label: "The Shephalee Story", href: pages.story },
      { label: "Our Fashion Statement", href: pages.fashionStatement },
      { label: "Book an Appointment", href: pages.bespoke },
      { label: "Contact Us", href: pages.contact },
    ],
    storyFeature: {
      heading: "Rooted in Tradition. Created for Generations.",
      copy: "Shephalee began as an effect of deliberations, dialogue, sheer passion, and a thirst to showcase our handwoven fabrics to the world in a new avatar. — Dr. Itirani Samanta",
      ctaLabel: "Discover Our Story",
      ctaHref: pages.story,
      photo: { src: editorial.house.img, alt: editorial.house.alt, pos: editorial.house.pos },
    },
    journalHref: pages.journal,
    journalPhoto: { src: campaign.feature.img, alt: campaign.feature.alt, pos: campaign.feature.pos },
    articles: articles.slice(0, 3).map((a) => ({
      title: a.title,
      href: `/journal/${a.blog.handle}/${a.handle}`,
      excerpt: a.excerpt,
      image: a.image,
    })),
    visitHref: pages.contact,
    consultHref: pages.bespoke,
  };

  const mobileItems: NavItem[] = [
    {
      label: "Shop",
      children: [
        { label: "View All Creations", href: href.shop() },
        { label: saree.navLabel, href: href.category(saree) },
        { label: lehenga.navLabel, href: href.category(lehenga) },
        {
          label: "Suits",
          href: href.category(nizami),
          sublinks: [{ label: nizami.navLabel, href: href.category(nizami) }],
        },
        { label: concept.navLabel, href: href.category(concept) },
        { label: longCoat.navLabel, href: href.category(longCoat) },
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
          <ul className="header-utility" aria-label="Utility navigation">
            <li className="hide-md">
              <Link href="/search">Search</Link>
            </li>
            <li className="hide-md">
              <a href={account}>Account</a>
            </li>
            <HeaderCounts wishlistHref={href.wishlist()} bagHref={href.bag()} live={storeConnected} />
          </ul>
        }
      />
    </HeaderShell>
  );
}
