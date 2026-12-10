import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/Logo Full.png";
import { accountUrl, getCollections, storeConnected } from "@/lib/shopify";
import { categories, href, legacyCollections, LEGACY, pages, SPECIAL_HANDLES } from "@/lib/site";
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
    <header className="site-header">
      <div className="header-top">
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
          {storeConnected && (
            <form role="search" action="/search" className="header-search">
              <label htmlFor="h-search" className="sr-only">Search products</label>
              <input id="h-search" name="q" type="search" placeholder="Search" autoComplete="off" />
              <button type="submit">Search</button>
            </form>
          )}
        </div>

        <Link href="/" className="logo" aria-label="SHEPHALEE home">
          <Image src={logo} alt="SHEPHALEE" priority sizes="(min-width: 1024px) 210px, 150px" />
        </Link>

        <ul className="header-utility" aria-label="Account and bag">
          <li className="hide-md"><a href={account}>Account</a></li>
          <HeaderCounts wishlistHref={href.wishlist()} bagHref={href.bag()} live={storeConnected} />
        </ul>
      </div>
      <nav className="header-nav" aria-label="Primary">
        <NavMenu items={items} />
      </nav>
    </header>
  );
}
