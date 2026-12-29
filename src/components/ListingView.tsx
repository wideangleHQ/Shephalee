import Link from "next/link";
import type { ReactNode } from "react";
import { formatMoney } from "@/lib/price";
import { canLoadMore, PAGE_SIZE, SORTS, type ProductPage, type SortId } from "@/lib/shopify";
import { fromShopify, ProductGrid } from "./ProductCard";
import { FilterForm, FilterPanel, FilterToggle, SortSelect } from "./ListingControls";

export type Params = Record<string, string | string[] | undefined>;

const list = (v: string | string[] | undefined) => (typeof v === "string" ? [v] : (v ?? []));

export function qs(params: Params, changes: Record<string, string | string[] | null>) {
  const out = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...params, ...changes })) {
    // Any change other than loading more returns to the first page.
    if (v === null || v === undefined || (k === "limit" && !(k in changes)) || k === "after") continue;
    for (const item of list(v)) out.append(k, item);
  }
  const s = out.toString();
  return s ? `?${s}` : "?";
}

// Exact result count: the full set when everything is loaded, otherwise Shopify's availability facet counts
// (which already reflect the other active filters). Unknown when neither is available.
function resultCount(page: ProductPage, applied: string[]): number | undefined {
  if (page.totalCount !== undefined) return page.totalCount;
  if (!page.pageInfo.hasNextPage) return page.products.length;
  const availability = page.filters.find((f) => f.values.some((v) => v.input.includes('"available"')));
  if (!availability) return undefined;
  const chosen = availability.values.filter((v) => applied.includes(v.input));
  return (chosen.length ? chosen : availability.values).reduce((n, v) => n + v.count, 0);
}

export default function ListingView({
  path,
  params,
  page,
  sort,
  limit = PAGE_SIZE,
  sorts = ["featured", "newest", "price-asc", "price-desc", "title-asc"],
  sortLabels = {},
  noun = ["piece", "pieces"],
  wide = false,
  head,
  nav,
  search,
  empty,
}: {
  path: string;
  params: Params;
  page: ProductPage;
  sort: SortId;
  limit?: number;
  sorts?: SortId[];
  sortLabels?: Partial<Record<SortId, string>>;
  noun?: [string, string];
  // Full-bleed, edge-to-edge gutters matching the homepage's own sections (used by the Shop page), instead of
  // the narrower centred reading container the other catalogue pages (category, collection, search) keep.
  wide?: boolean;
  head: ReactNode;
  nav?: ReactNode;
  search?: ReactNode;
  empty: ReactNode;
}) {
  const applied = list(params.f);
  const hasPrice = Boolean(params.pmin || params.pmax);
  const activeCount = applied.length + (hasPrice ? 1 : 0);
  const facets = page.filters.filter((f) => f.type === "PRICE_RANGE" || f.values.some((v) => v.count > 0 || applied.includes(v.input)));
  const labelFor = (input: string) => page.filters.flatMap((f) => f.values).find((v) => v.input === input)?.label ?? "Filter";
  const currency = page.products[0]?.priceRange.minVariantPrice.currencyCode ?? "INR";
  const count = resultCount(page, applied);
  const clearHref = `${path}${qs(params, { f: null, pmin: null, pmax: null })}`;
  // Hidden fields carry the rest of the view (search, category, sort) through a filter submit.
  const keep = Object.entries(params).filter(([k]) => !["f", "pmin", "pmax", "limit", "after"].includes(k));

  return (
    <div className={`listing${wide ? " listing-wide" : ""}`}>
      {head}
      {nav}

      <div className="listing-bar">
        {search}
        <div className="listing-tools">
          {facets.length > 0 && <FilterToggle count={activeCount} />}
          <p className="listing-count" aria-live="polite">
            {count !== undefined ? `${count} ${count === 1 ? noun[0] : noun[1]}` : `${page.products.length}+ ${noun[1]}`}
          </p>
          <SortSelect value={sort} options={sorts.map((id) => ({ id, label: sortLabels[id] ?? SORTS[id].label }))} />
        </div>
      </div>

      {activeCount > 0 && (
        <ul className="chips" aria-label="Applied filters">
          {applied.map((input) => (
            <li key={input}>
              <Link href={`${path}${qs(params, { f: applied.filter((x) => x !== input) })}`} scroll={false} aria-label={`Remove filter ${labelFor(input)}`}>
                {labelFor(input)} <span aria-hidden="true">×</span>
              </Link>
            </li>
          ))}
          {hasPrice && (
            <li>
              <Link href={`${path}${qs(params, { pmin: null, pmax: null })}`} scroll={false} aria-label="Remove price filter">
                {params.pmin ? formatMoney(String(params.pmin), currency) : "Any"} – {params.pmax ? formatMoney(String(params.pmax), currency) : "Any"}{" "}
                <span aria-hidden="true">×</span>
              </Link>
            </li>
          )}
          <li><Link href={clearHref} scroll={false} className="chips-clear">Clear all</Link></li>
        </ul>
      )}

      <div className={`listing-body${facets.length ? " has-filters" : ""}`}>
        {facets.length > 0 && (
          <FilterPanel count={activeCount}>
            <FilterForm path={path} className="filter-form" key={JSON.stringify(params)}>
              {keep.flatMap(([k, v]) => list(v).map((item) => <input key={`${k}=${item}`} type="hidden" name={k} value={item} />))}
              <div className="filter-groups">
                {facets.map((f) => (
                  <details key={f.id} className="filter-group" open>
                    <summary>{f.label}</summary>
                    {f.type === "PRICE_RANGE" ? (
                      <div className="price-range">
                        <label>
                          <span>Min (₹)</span>
                          <input type="number" name="pmin" min={0} step={1000} inputMode="numeric" defaultValue={list(params.pmin)[0]} />
                        </label>
                        <label>
                          <span>Max (₹)</span>
                          <input type="number" name="pmax" min={0} step={1000} inputMode="numeric" defaultValue={list(params.pmax)[0]} />
                        </label>
                      </div>
                    ) : (
                      f.values
                        .filter((v) => v.count > 0 || applied.includes(v.input))
                        .map((v) => (
                          <label key={v.id} className="check">
                            <input type="checkbox" name="f" value={v.input} defaultChecked={applied.includes(v.input)} />
                            <span>{v.label}</span>
                            <span className="check-count">{v.count}</span>
                          </label>
                        ))
                    )}
                  </details>
                ))}
              </div>
              <div className="filter-actions">
                <Link href={clearHref} scroll={false} className="btn">Clear all</Link>
                <button type="submit" className="btn btn-dark">Apply</button>
              </div>
            </FilterForm>
          </FilterPanel>
        )}

        <div className="listing-results">
          {page.products.length ? (
            <>
              <ProductGrid products={page.products.map(fromShopify)} priorityCount={4} quickAdd />
              {page.pageInfo.hasNextPage && canLoadMore(limit) && (
                <nav className="pager" aria-label="More results">
                  <p className="pager-note">
                    Showing {page.products.length}
                    {count !== undefined && ` of ${count}`}
                  </p>
                  <Link href={`${path}${qs(params, { limit: String(limit + PAGE_SIZE) })}`} scroll={false} className="btn">
                    Load more
                  </Link>
                </nav>
              )}
            </>
          ) : (
            <div className="empty">{empty}</div>
          )}
        </div>
      </div>
    </div>
  );
}
