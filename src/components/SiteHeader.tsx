import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import wordmark from "@/assets/Logo Wordmark.png";
import { accountUrl, getCollections, storeConnected } from "@/lib/shopify";
import { categories, href, legacyCollections, LEGACY, pages, SPECIAL_HANDLES } from "@/lib/site";
import HeaderShell from "./HeaderShell";
import NavMenu, { type NavItem } from "./NavMenu";
import MobileMenu from "./MobileMenu";
import HeaderCounts from "./HeaderCounts";

async function navCollections() {
  if (!storeConnected) return legacyCollections;
  try {
    return (await getCollections()).filter((c) => !SPECIAL_HANDLES.has(c.handle));
  } catch {
    return [];
  }
}

export default async function SiteHeader() {
  const collections = await navCollections();
  const items: NavItem[] = [
    {
      label: "Shop",
      children: [{ label: "Shop All", href: href.shop() }, ...categories.map((c) => ({ label: c.navLabel, href: href.category(c) }))],
    },
    {
      label: "Collections",
      children: collections.map((c) => ({ label: c.title, href: href.collection(c.handle) })),
      viewAll: { label: "All collections", href: href.collections() },
    },
    { label: "Bespoke", href: pages.bespoke },
    { label: "Our Story", href: pages.story },
    { label: "Journal", href: pages.journal },
  ];
  const account = accountUrl ?? `${LEGACY}/profile`;

  return (
    <HeaderShell>
      <div className="header-inner">
        <div className="header-left">
          <MobileMenu
            items={items}
            search={storeConnected}
            utility={[
              { label: "Account", href: account },
              { label: "Wishlist", href: href.wishlist() },
              { label: "Contact Us", href: pages.contact },
            ]}
          />
          <nav className="header-nav" aria-label="Primary">
            <NavMenu items={items} />
          </nav>
        </div>

        <Link href="/" className="logo" aria-label="SHEPHALEE home">
          <Image src={wordmark} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 180px, 136px" className="logo-wordmark" />
          <Image src={logo} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 200px, 144px" className="logo-full" />
        </Link>

        <ul className="header-utility" aria-label="Utility navigation">
          {storeConnected && (
            <li className="hide-md">
              <Link href="/search">Search</Link>
            </li>
          )}
          <li className="hide-md">
            <a href={account}>Account</a>
          </li>
          <HeaderCounts wishlistHref={href.wishlist()} bagHref={href.bag()} live={storeConnected} />
        </ul>
      </div>
    </HeaderShell>
  );
}
