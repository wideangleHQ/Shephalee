import Link from "next/link";
import type { ReactNode } from "react";
import { formatMoney } from "@/lib/price";
import { SORTS, type ProductPage, type SortId } from "@/lib/shopify";
import { fromShopify, ProductGrid } from "./ProductCard";
import { FilterPanel, SortSelect } from "./ListingControls";

export type Params = Record<string, string | string[] | undefined>;

const list = (v: string | string[] | undefined) => (typeof v === "string" ? [v] : (v ?? []));

function qs(params: Params, changes: Record<string, string | string[] | null>) {
  const out = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...params, ...changes })) {
    // Any change other than paging returns to the first page.
    if (v === null || v === undefined || (k === "after" && !(k in changes))) continue;
    for (const item of list(v)) out.append(k, item);
  }
  const s = out.toString();
  return s ? `?${s}` : "?";
}

export default function ListingView({
  path,
  params,
  page,
  sort,
  sorts = Object.keys(SORTS) as SortId[],
  sortLabels = {},
  head,
  empty,
}: {
  path: string;
  params: Params;
  page: ProductPage;
  sort: SortId;
  sorts?: SortId[];
  sortLabels?: Partial<Record<SortId, string>>;
  head: ReactNode;
  empty: ReactNode;
}) {
  const applied = list(params.f);
  const hasPrice = Boolean(params.pmin || params.pmax);
  const activeCount = applied.length + (hasPrice ? 1 : 0);
  const facets = page.filters.filter((f) => f.type === "PRICE_RANGE" || f.values.some((v) => v.count > 0 || applied.includes(v.input)));
  const labelFor = (input: string) => page.filters.flatMap((f) => f.values).find((v) => v.input === input)?.label ?? "Filter";
  const currency = page.products[0]?.priceRange.minVariantPrice.currencyCode ?? "INR";

  return (
    <div className="listing">
      {head}
      <div className="listing-bar">
        <p className="listing-count" aria-live="polite">
          {page.totalCount !== undefined
            ? `${page.totalCount} ${page.totalCount === 1 ? "product" : "products"}`
            : `${page.products.length}${page.pageInfo.hasNextPage ? "+" : ""} products`}
        </p>
        <SortSelect value={sort} options={sorts.map((id) => ({ id, label: sortLabels[id] ?? SORTS[id].label }))} />
      </div>

      {activeCount > 0 && (
        <ul className="chips" aria-label="Applied filters">
          {applied.map((input) => (
            <li key={input}>
              <Link href={`${path}${qs(params, { f: applied.filter((x) => x !== input) })}`} aria-label={`Remove filter ${labelFor(input)}`}>
                {labelFor(input)} <span aria-hidden="true">×</span>
              </Link>
            </li>
          ))}
          {hasPrice && (
            <li>
              <Link href={`${path}${qs(params, { pmin: null, pmax: null })}`} aria-label="Remove price filter">
                {params.pmin ? formatMoney(String(params.pmin), currency) : "Any"} – {params.pmax ? formatMoney(String(params.pmax), currency) : "Any"}{" "}
                <span aria-hidden="true">×</span>
              </Link>
            </li>
          )}
          <li><Link href={`${path}${qs(params, { f: null, pmin: null, pmax: null })}`} className="chips-clear">Clear all</Link></li>
        </ul>
      )}

      <div className={`listing-body${facets.length ? " has-filters" : ""}`}>
        {facets.length > 0 && (
          <FilterPanel count={activeCount}>
            <form method="get" action={path} className="filter-form">
              {typeof params.q === "string" && <input type="hidden" name="q" value={params.q} />}
              <input type="hidden" name="sort" value={sort} />
              {facets.map((f) =>
                f.type === "PRICE_RANGE" ? (
                  <fieldset key={f.id}>
                    <legend>{f.label}</legend>
                    <div className="price-range">
                      <label>
                        <span>Min ({currency})</span>
                        <input type="number" name="pmin" min={0} inputMode="numeric" defaultValue={list(params.pmin)[0]} />
                      </label>
                      <label>
                        <span>Max ({currency})</span>
                        <input type="number" name="pmax" min={0} inputMode="numeric" defaultValue={list(params.pmax)[0]} />
                      </label>
                    </div>
                  </fieldset>
                ) : (
                  <fieldset key={f.id}>
                    <legend>{f.label}</legend>
                    {f.values
                      .filter((v) => v.count > 0 || applied.includes(v.input))
                      .map((v) => (
                        <label key={v.id} className="check">
                          <input type="checkbox" name="f" value={v.input} defaultChecked={applied.includes(v.input)} />
                          <span>{v.label}</span>
                          <span className="check-count">{v.count}</span>
                        </label>
                      ))}
                  </fieldset>
                ),
              )}
              <div className="filter-actions">
                <button type="submit" className="btn btn-dark">Apply</button>
                <Link href={`${path}${qs(params, { f: null, pmin: null, pmax: null })}`} className="btn">Reset</Link>
              </div>
            </form>
          </FilterPanel>
        )}

        <div className="listing-results">
          {page.products.length ? (
            <>
              <ProductGrid products={page.products.map(fromShopify)} priorityCount={4} />
              {(page.pageInfo.hasNextPage || params.after) && (
                <nav className="pager" aria-label="Pagination">
                  {params.after && <Link href={`${path}${qs(params, {})}`} className="btn">First page</Link>}
                  {page.pageInfo.hasNextPage && page.pageInfo.endCursor && (
                    <Link href={`${path}${qs(params, { after: page.pageInfo.endCursor })}`} className="btn">Next page</Link>
                  )}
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
