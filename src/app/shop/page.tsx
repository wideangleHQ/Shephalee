import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ListingSearch } from "@/components/ListingControls";
import ListingView, { qs, type Params } from "@/components/ListingView";
import {
  getAllProducts,
  getCollectionProducts,
  getNonEmptyCollections,
  parseFilters,
  parseLimit,
  parseSort,
  queryProducts,
  searchProducts,
  storeConnected,
  type ProductPage,
} from "@/lib/shopify";
import { href, shopCategories, type ShopCategory } from "@/lib/site";

const CATEGORIES: ShopCategory[] = [{ id: "all", label: "All Creations" }, ...shopCategories];

const TITLE = "A World of Timeless Creations";
const INTRO = "Discover thoughtfully crafted creations, where tradition meets contemporary elegance.";

const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);

export async function generateMetadata({ searchParams }: { searchParams: Promise<Params> }): Promise<Metadata> {
  const p = await searchParams;
  const cat = CATEGORIES.find((c) => c.id === one(p.cat) && c.id !== "all");
  // Search, filter, sort and paging views are not indexed; each category view has a clean canonical URL.
  const filtered = ["q", "f", "pmin", "pmax", "sort", "limit"].some((k) => p[k] !== undefined);
  return {
    title: cat ? `${cat.label} — Shop — SHEPHALEE` : `Shop — ${TITLE} — SHEPHALEE`,
    description: cat
      ? `Shop SHEPHALEE ${cat.label.toLowerCase()}: handcrafted pieces with prices, details and availability.`
      : "Shop SHEPHALEE sarees, suits, co-ord sets and lehengas, handcrafted and thoughtfully curated.",
    alternates: { canonical: cat ? `/shop?cat=${cat.id}` : "/shop" },
    robots: filtered ? { index: false, follow: true } : undefined,
  };
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<Params> }) {
  // Mirrors shop/layout: the page renders on its own too, so it must not reach the store unconnected.
  if (!storeConnected) redirect(href.shop());
  const params = await searchParams;
  const sort = parseSort(params.sort);
  const limit = parseLimit(params.limit);
  const q = (one(params.q) ?? "").trim().slice(0, 100);
  const filters = parseFilters(params);

  // Only categories that currently hold storefront products are offered.
  const available = await getNonEmptyCollections(CATEGORIES.filter((c) => c.id !== "all").map((c) => c.id)).catch(
    () => new Set<string>(),
  );
  const requested = CATEGORIES.find((c) => c.id === one(params.cat));
  const cat = requested && (requested.id === "all" || available.has(requested.id)) ? requested : CATEGORIES[0];

  let page: ProductPage;
  if (q) {
    // Text search runs on Shopify search; the category narrows it by product type.
    const scoped = cat.type ? [...filters, { productType: cat.type }] : filters;
    const s = ["newest", "title-asc"].includes(sort) ? "featured" : sort;
    page = await searchProducts({ query: q, sort: s, filters: scoped, first: limit }).catch(() => null as ProductPage | null) ?? {
      products: [],
      filters: [],
      pageInfo: { hasNextPage: false, endCursor: null },
    };
    // Shopify's search index can lag behind newly published products; fall back to the catalogue query.
    if (!page.products.length) page = await queryProducts({ term: q, productType: cat.type, filters, sort: s, first: limit });
  } else {
    const handle = cat.id;
    const collection = await getCollectionProducts(handle, { sort, filters, first: limit });
    page = collection ?? (handle === "all" ? await getAllProducts({ sort, first: limit }) : { products: [], filters: [], pageInfo: { hasNextPage: false, endCursor: null } });
  }

  const top = CATEGORIES.filter((c) => !c.parent && (c.id === "all" || available.has(c.id)));
  const activeTop = cat.parent ?? cat.id;
  const subs = CATEGORIES.filter((c) => c.parent === activeTop && available.has(c.id));
  // Category links keep the search and sort, and drop filters, which differ per category.
  const catHref = (id: string) => `/shop${qs(params, { cat: id === "all" ? null : id, f: null, pmin: null, pmax: null })}`.replace(/\?$/, "");

  return (
    <ListingView
      path="/shop"
      wide
      params={params}
      page={page}
      sort={q && ["newest", "title-asc"].includes(sort) ? "featured" : sort}
      limit={limit}
      sorts={q ? ["featured", "price-asc", "price-desc"] : undefined}
      sortLabels={q ? { featured: "Relevance" } : undefined}
      noun={["creation", "creations"]}
      head={
        <header className="shop-head">
          <h1 className="shop-title">{TITLE}</h1>
          <p className="shop-intro">{INTRO}</p>
        </header>
      }
      nav={
        <nav className="shop-cats" aria-label="Shop categories">
          <ul className="shop-cats-row">
            {top.map((c) => (
              <li key={c.id}>
                <Link href={catHref(c.id)} scroll={false} aria-current={activeTop === c.id ? "page" : undefined}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          {subs.length > 0 && (
            <ul className="shop-cats-sub" aria-label={`${CATEGORIES.find((c) => c.id === activeTop)?.label} categories`}>
              <li>
                <Link href={catHref(activeTop)} scroll={false} aria-current={cat.id === activeTop ? "page" : undefined}>
                  All {CATEGORIES.find((c) => c.id === activeTop)?.label}
                </Link>
              </li>
              {subs.map((c) => (
                <li key={c.id}>
                  <Link href={catHref(c.id)} scroll={false} aria-current={cat.id === c.id ? "page" : undefined}>
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      }
      search={<ListingSearch path="/shop" initial={q} placeholder="Search creations..." />}
      empty={
        q ? (
          <p>
            Nothing matched “{q}”{cat.id !== "all" && ` in ${cat.label}`}. Try another word, or{" "}
            <Link href={catHref("all")}>browse all creations</Link>.
          </p>
        ) : (
          <p>
            No creations match these filters. <Link href={`/shop${qs(params, { f: null, pmin: null, pmax: null })}`}>Clear filters</Link>
          </p>
        )
      }
    />
  );
}
