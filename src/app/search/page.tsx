import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import ListingView, { type Params } from "@/components/ListingView";
import { storeConnected, parseFilters, parseLimit, parseSort, queryProducts, searchCollections, searchProducts } from "@/lib/shopify";
import { LEGACY } from "@/lib/site";

export const metadata: Metadata = { title: "Search — SHEPHALEE", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<Params> }) {
  if (!storeConnected) redirect(LEGACY);
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const sort = parseSort(params.sort);
  const limit = parseLimit(params.limit);

  const form = (
    <form role="search" action="/search" className="search-form">
      <label htmlFor="s-q" className="sr-only">Search products</label>
      <input id="s-q" name="q" type="search" defaultValue={q} placeholder="Search by name, colour or fabric" autoComplete="off" />
      <button type="submit" className="btn btn-dark">Search</button>
      {q && <Link href="/search" className="search-clear">Clear</Link>}
    </form>
  );

  if (!q) {
    return (
      <div className="page">
        <header className="page-head">
          <h1 className="page-title">Search</h1>
          {form}
        </header>
      </div>
    );
  }

  const filters = parseFilters(params);
  const [found, collections] = await Promise.all([
    searchProducts({ query: q, sort, filters, first: limit }).catch(() => null),
    searchCollections(q).catch(() => []),
  ]);
  // Shopify's search index can lag behind newly published products; fall back to the catalogue query.
  const page = found?.products.length ? found : await queryProducts({ term: q, filters, sort, first: limit });

  return (
    <ListingView
      path="/search"
      params={params}
      page={page}
      sort={sort}
      limit={limit}
      sorts={["featured", "price-asc", "price-desc"]}
      sortLabels={{ featured: "Relevance" }}
      head={
        <header className="page-head">
          <h1 className="page-title">Results for “{q}”</h1>
          {form}
          {collections.length > 0 && (
            <ul className="search-collections" aria-label="Matching collections">
              {collections.map((c) => (
                <li key={c.handle}>
                  <Link href={`/collections/${c.handle}`}>
                    {c.image && <Image src={c.image.url} alt="" width={64} height={80} className="cover" />}
                    <span>
                      <span className="label">Collection</span>
                      {c.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </header>
      }
      empty={
        <p>
          Nothing matched “{q}”. Try a different word, or <Link href="/shop">browse all pieces</Link>.
        </p>
      }
    />
  );
}
