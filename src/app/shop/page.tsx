import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ListingView, { type Params } from "@/components/ListingView";
import { getAllProducts, getCollectionProducts, parseFilters, parseSort, storeConnected } from "@/lib/shopify";
import { href } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop All — SHEPHALEE",
  description: "Shop the complete SHEPHALEE catalogue of sarees, lehengas, Nizami suits, concept sarees, long coats and contemporary fashion.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<Params> }) {
  // Mirrors shop/layout: the page renders on its own too, so it must not reach the store unconnected.
  if (!storeConnected) redirect(href.shop());
  const params = await searchParams;
  const sort = parseSort(params.sort);
  const after = typeof params.after === "string" ? params.after : undefined;

  // A store collection with the handle "all" gives Shop All real filter facets; otherwise list products unfiltered.
  const all = await getCollectionProducts("all", { sort, filters: parseFilters(params), after });
  const page = all ?? (await getAllProducts({ sort, after }));

  return (
    <ListingView
      path="/shop"
      params={params}
      page={page}
      sort={sort}
      head={
        <header className="page-head">
          <h1 className="page-title">Shop All</h1>
        </header>
      }
      empty={<p>No products match these filters.</p>}
    />
  );
}
