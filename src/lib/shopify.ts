// Shopify Storefront API client. Server-only: the token is read from env and never sent to the browser.
// Required env: SHOPIFY_STORE_DOMAIN (e.g. shephalee.myshopify.com) and SHOPIFY_STOREFRONT_ACCESS_TOKEN.
// SHOPIFY_STOREFRONT_API_URL optionally overrides the endpoint (local testing against https://mock.shop/api).

const API_VERSION = "2026-10";
const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const endpoint =
  process.env.SHOPIFY_STOREFRONT_API_URL ?? (domain ? `https://${domain}/api/${API_VERSION}/graphql.json` : undefined);

export const storeConnected = Boolean(endpoint);
// Shopify-hosted customer accounts (sign-in, profile, order history).
export const accountUrl = domain ? `https://${domain}/account` : undefined;

export class StoreError extends Error {}

const CATALOGUE_REVALIDATE = 300;

export async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
  { live = false }: { live?: boolean } = {},
): Promise<T> {
  if (!endpoint) throw new StoreError("The SHEPHALEE store is not connected.");
  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { "X-Shopify-Storefront-Access-Token": token } : {}),
      },
      body: JSON.stringify({ query, variables }),
      // Carts and stock must be live; catalogue reads can be cached briefly.
      ...(live ? { cache: "no-store" as const } : { next: { revalidate: CATALOGUE_REVALIDATE } }),
    });
  } catch {
    throw new StoreError("The store could not be reached.");
  }
  if (!res.ok) throw new StoreError(`The store responded with ${res.status}.`);
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length || !json.data) {
    console.error("Storefront API error", json.errors);
    throw new StoreError("The store returned an error.");
  }
  return json.data;
}

/* ---------- Types ---------- */

export type Money = { amount: string; currencyCode: string };
export type ShopImage = { url: string; altText: string | null; width: number | null; height: number | null };

export type ProductSummary = {
  id: string;
  handle: string;
  title: string;
  availableForSale: boolean;
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money };
  images: { nodes: ShopImage[] };
  /** Listing reads only: up to two variants, enough to tell a single-variant product (quick add) from one with options. */
  quick?: { nodes: { id: string; availableForSale: boolean }[] };
};

export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: { name: string; value: string }[];
  image: ShopImage | null;
};

export type Metafield = { key: string; value: string; type: string } | null;

export type ProductDetail = ProductSummary & {
  descriptionHtml: string;
  description: string;
  productType: string;
  seo: { title: string | null; description: string | null };
  options: { name: string; optionValues: { name: string }[] }[];
  variants: { nodes: Variant[] };
  collections: { nodes: { handle: string; title: string }[] };
  metafields: Metafield[];
};

export type FilterValue = { id: string; label: string; count: number; input: string };
export type Filter = { id: string; label: string; type: "LIST" | "PRICE_RANGE" | "BOOLEAN"; values: FilterValue[] };
export type PageInfo = { hasNextPage: boolean; endCursor: string | null };

export type CollectionSummary = {
  handle: string;
  title: string;
  description: string;
  image: ShopImage | null;
};

export type ProductPage = {
  products: ProductSummary[];
  filters: Filter[];
  pageInfo: PageInfo;
  totalCount?: number;
};

/* ---------- Fragments ---------- */

const IMAGE = `url altText width height`;
const MONEY = `amount currencyCode`;

const PRODUCT_SUMMARY = `
  id handle title availableForSale
  priceRange { minVariantPrice { ${MONEY} } }
  compareAtPriceRange { minVariantPrice { ${MONEY} } }
  images(first: 2) { nodes { ${IMAGE} } }
`;

// Listing cards also carry the first variants for quick add; aliased so it never clashes with a product's full `variants`.
const LISTING = `${PRODUCT_SUMMARY} quick: variants(first: 2) { nodes { id availableForSale } }`;

const FILTERS = `filters { id label type values { id label count input } }`;

// Product attributes the store keeps as metafields (namespace "custom"). Missing ones are simply not shown.
export const ATTRIBUTE_KEYS = ["colour", "fabric", "craft", "pattern", "blouse", "care", "story"] as const;

/* ---------- Sorting ---------- */

export const SORTS = {
  featured: { label: "Featured", key: "COLLECTION_DEFAULT", reverse: false },
  newest: { label: "Newest", key: "CREATED", reverse: true },
  "price-asc": { label: "Price: low to high", key: "PRICE", reverse: false },
  "price-desc": { label: "Price: high to low", key: "PRICE", reverse: true },
  "title-asc": { label: "Alphabetically: A–Z", key: "TITLE", reverse: false },
} as const;
export type SortId = keyof typeof SORTS;
export const parseSort = (s: unknown): SortId => (typeof s === "string" && s in SORTS ? (s as SortId) : "featured");

/* ---------- Queries ---------- */

export async function getCollections(): Promise<CollectionSummary[]> {
  const data = await storefront<{ collections: { nodes: CollectionSummary[] } }>(`{
    collections(first: 100, sortKey: TITLE) { nodes { handle title description image { ${IMAGE} } } }
  }`);
  return data.collections.nodes;
}

export async function getCollectionProducts(
  handle: string,
  opts: { sort: SortId; filters: unknown[]; after?: string; first?: number },
): Promise<(CollectionSummary & { descriptionHtml: string } & ProductPage) | null> {
  const s = SORTS[opts.sort];
  const data = await storefront<{
    collection:
      | (CollectionSummary & {
          descriptionHtml: string;
          products: { nodes: ProductSummary[]; filters: Filter[]; pageInfo: PageInfo };
        })
      | null;
  }>(
    `query($handle: String!, $sortKey: ProductCollectionSortKeys, $reverse: Boolean, $filters: [ProductFilter!], $after: String, $first: Int!) {
      collection(handle: $handle) {
        handle title description descriptionHtml image { ${IMAGE} }
        products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse, filters: $filters) {
          ${FILTERS}
          pageInfo { hasNextPage endCursor }
          nodes { ${LISTING} }
        }
      }
    }`,
    { handle, sortKey: s.key, reverse: s.reverse, filters: opts.filters, after: opts.after, first: opts.first ?? 24 },
  );
  if (!data.collection) return null;
  const { products, ...collection } = data.collection;
  return { ...collection, products: products.nodes, filters: products.filters, pageInfo: products.pageInfo };
}

// Used for Shop All when the store has no "all" collection: no facets, so no filters are offered.
export async function getAllProducts(opts: { sort: SortId; after?: string; first?: number }): Promise<ProductPage> {
  const s = SORTS[opts.sort];
  // "Featured" falls back to the store's default order; it is never presented as a sales ranking.
  const sortKey = s.key === "COLLECTION_DEFAULT" ? null : s.key === "CREATED" ? "CREATED_AT" : s.key;
  const data = await storefront<{ products: { nodes: ProductSummary[]; pageInfo: PageInfo } }>(
    `query($sortKey: ProductSortKeys, $reverse: Boolean, $after: String, $first: Int!) {
      products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
        pageInfo { hasNextPage endCursor }
        nodes { ${LISTING} }
      }
    }`,
    { sortKey, reverse: s.reverse, after: opts.after, first: opts.first ?? 24 },
  );
  return { products: data.products.nodes, filters: [], pageInfo: data.products.pageInfo };
}

// Homepage "Shephalee Selection": one catalogue read (cached) carrying what the cards need to add to bag.
export type SelectionProduct = ProductSummary & {
  productType: string;
  description: string;
  options: { name: string; optionValues: { name: string }[] }[];
  variants: { nodes: { id: string; availableForSale: boolean }[] };
};

export async function getSelectionProducts(): Promise<SelectionProduct[]> {
  const data = await storefront<{ products: { nodes: SelectionProduct[] } }>(`{
    products(first: 100) {
      nodes {
        ${PRODUCT_SUMMARY.replace("images(first: 2)", "images(first: 1)")}
        productType description
        options { name optionValues { name } }
        variants(first: 2) { nodes { id availableForSale } }
      }
    }
  }`);
  return data.products.nodes;
}

export async function searchProducts(opts: {
  query: string;
  sort: SortId;
  filters: unknown[];
  after?: string;
  first?: number;
}): Promise<ProductPage> {
  // Search supports relevance and price ordering only.
  const sortKey = opts.sort.startsWith("price") ? "PRICE" : "RELEVANCE";
  const data = await storefront<{
    search: { totalCount: number; productFilters: Filter[]; pageInfo: PageInfo; nodes: ProductSummary[] };
  }>(
    `query($query: String!, $sortKey: SearchSortKeys, $reverse: Boolean, $filters: [ProductFilter!], $after: String, $first: Int!) {
      search(query: $query, first: $first, after: $after, types: [PRODUCT], sortKey: $sortKey, reverse: $reverse,
             productFilters: $filters, unavailableProducts: LAST) {
        totalCount
        productFilters { id label type values { id label count input } }
        pageInfo { hasNextPage endCursor }
        nodes { ... on Product { ${LISTING} } }
      }
    }`,
    { query: opts.query, sortKey, reverse: opts.sort === "price-desc", filters: opts.filters, after: opts.after, first: opts.first ?? 24 },
  );
  const r = data.search;
  return { products: r.nodes, filters: r.productFilters, pageInfo: r.pageInfo, totalCount: r.totalCount };
}

// Catalogue search through the products connection's query syntax (title, description, type, price, availability).
// Used when Shopify's search index returns nothing (e.g. while a new store is still being indexed). It has no
// facets, so applied price/availability filters are expressed as query terms instead.
export async function queryProducts(opts: {
  term: string;
  productType?: string;
  filters: unknown[];
  sort: SortId;
  first?: number;
}): Promise<ProductPage> {
  const clean = opts.term.replace(/["\\:()*]/g, " ").trim();
  const terms = [clean];
  if (opts.productType) terms.push(`product_type:"${opts.productType}"`);
  for (const f of opts.filters as { price?: { min?: number; max?: number }; available?: boolean }[]) {
    if (f?.price?.min !== undefined) terms.push(`variants.price:>=${Number(f.price.min)}`);
    if (f?.price?.max !== undefined) terms.push(`variants.price:<=${Number(f.price.max)}`);
    if (typeof f?.available === "boolean") terms.push(`available_for_sale:${f.available}`);
  }
  const s = SORTS[opts.sort];
  const sortKey = s.key === "PRICE" ? "PRICE" : "RELEVANCE";
  const data = await storefront<{ products: { nodes: ProductSummary[]; pageInfo: PageInfo } }>(
    `query($q: String!, $sortKey: ProductSortKeys, $reverse: Boolean, $first: Int!) {
      products(first: $first, query: $q, sortKey: $sortKey, reverse: $reverse) {
        pageInfo { hasNextPage endCursor }
        nodes { ${LISTING} }
      }
    }`,
    { q: terms.join(" "), sortKey, reverse: opts.sort === "price-desc", first: opts.first ?? 24 },
  );
  return { products: data.products.nodes, filters: [], pageInfo: data.products.pageInfo };
}

// Which of these collections currently have at least one storefront product (one request).
export async function getNonEmptyCollections(handles: string[]): Promise<Set<string>> {
  const data = await storefront<Record<string, { products: { nodes: { id: string }[] } } | null>>(
    `query(${handles.map((_, i) => `$h${i}: String!`).join(", ")}) {
      ${handles.map((_, i) => `c${i}: collection(handle: $h${i}) { products(first: 1) { nodes { id } } }`).join("\n")}
    }`,
    Object.fromEntries(handles.map((h, i) => [`h${i}`, h])),
  );
  return new Set(handles.filter((_, i) => (data[`c${i}`]?.products.nodes.length ?? 0) > 0));
}

/* ---------- Listing pagination ---------- */

// "Load more" grows the page size in the URL (shareable, refresh-safe) instead of chaining cursors.
export const PAGE_SIZE = 24;
const MAX_PAGE = 240;
export const parseLimit = (v: unknown): number => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n > PAGE_SIZE ? Math.min(Math.ceil(n / PAGE_SIZE) * PAGE_SIZE, MAX_PAGE) : PAGE_SIZE;
};
export const canLoadMore = (limit: number) => limit < MAX_PAGE;

export async function searchCollections(query: string): Promise<CollectionSummary[]> {
  const data = await storefront<{ predictiveSearch: { collections: CollectionSummary[] } | null }>(
    `query($query: String!) {
      predictiveSearch(query: $query, limit: 4, types: [COLLECTION]) {
        collections { handle title description image { ${IMAGE} } }
      }
    }`,
    { query },
  );
  return data.predictiveSearch?.collections ?? [];
}

export async function getProduct(handle: string): Promise<ProductDetail | null> {
  const data = await storefront<{ product: ProductDetail | null }>(
    `query($handle: String!, $ids: [HasMetafieldsIdentifier!]!) {
      product(handle: $handle) {
        ${PRODUCT_SUMMARY.replace("images(first: 2)", "images(first: 20)")}
        description descriptionHtml productType
        seo { title description }
        options { name optionValues { name } }
        variants(first: 100) {
          nodes {
            id title availableForSale
            price { ${MONEY} } compareAtPrice { ${MONEY} }
            selectedOptions { name value }
            image { ${IMAGE} }
          }
        }
        collections(first: 5) { nodes { handle title } }
        metafields(identifiers: $ids) { key value type }
      }
    }`,
    { handle, ids: ATTRIBUTE_KEYS.map((key) => ({ namespace: "custom", key })) },
  );
  return data.product;
}

export async function getRecommendations(productId: string): Promise<ProductSummary[]> {
  const data = await storefront<{ productRecommendations: ProductSummary[] | null }>(
    `query($id: ID!) { productRecommendations(productId: $id) { ${PRODUCT_SUMMARY} } }`,
    { id: productId },
  );
  return (data.productRecommendations ?? []).slice(0, 4);
}

export type WishlistProduct = ProductSummary & { variants: { nodes: { id: string; availableForSale: boolean }[] } };

export async function getProductsByIds(ids: string[]): Promise<WishlistProduct[]> {
  if (!ids.length) return [];
  // One aliased product(id:) lookup per ID, in a single request; unpublished products come back null.
  const fields = `${PRODUCT_SUMMARY} variants(first: 2) { nodes { id availableForSale } }`;
  const data = await storefront<Record<string, WishlistProduct | null>>(
    `query(${ids.map((_, i) => `$id${i}: ID!`).join(", ")}) {
      ${ids.map((_, i) => `p${i}: product(id: $id${i}) { ${fields} }`).join("\n")}
    }`,
    Object.fromEntries(ids.map((id, i) => [`id${i}`, id])),
    { live: true },
  );
  return Object.values(data).filter((n): n is WishlistProduct => Boolean(n?.id));
}

export type Policy = { title: string; handle: string; body: string };
export type Policies = Record<"privacyPolicy" | "refundPolicy" | "shippingPolicy" | "termsOfService", Policy | null>;

export async function getPolicies(): Promise<Policies> {
  const p = `title handle body`;
  const data = await storefront<{ shop: Policies }>(`{
    shop { privacyPolicy { ${p} } refundPolicy { ${p} } shippingPolicy { ${p} } termsOfService { ${p} } }
  }`);
  return data.shop;
}

/* ---------- Journal ---------- */

export type ArticleSummary = {
  handle: string;
  title: string;
  excerpt: string | null;
  image: ShopImage | null;
  blog: { handle: string };
};

export async function getArticles(): Promise<ArticleSummary[]> {
  const data = await storefront<{ articles: { nodes: ArticleSummary[] } }>(`{
    articles(first: 3, sortKey: PUBLISHED_AT, reverse: true) {
      nodes { handle title excerpt image { ${IMAGE} } blog { handle } }
    }
  }`);
  return data.articles.nodes;
}

export type Article = { title: string; contentHtml: string; excerpt: string | null; publishedAt: string; image: ShopImage | null };

export async function getArticle(blog: string, handle: string): Promise<Article | null> {
  const data = await storefront<{ blog: { articleByHandle: Article | null } | null }>(
    `query($blog: String!, $handle: String!) {
      blog(handle: $blog) { articleByHandle(handle: $handle) { title contentHtml excerpt publishedAt image { ${IMAGE} } } }
    }`,
    { blog, handle },
  );
  return data.blog?.articleByHandle ?? null;
}

/* ---------- Filter params ---------- */

// URL ⇄ Shopify filters. Values are Shopify's own `input` JSON strings, so only facets the store exposes can be applied.
export function parseFilters(params: { f?: string | string[]; pmin?: string; pmax?: string }): unknown[] {
  const list = typeof params.f === "string" ? [params.f] : (params.f ?? []);
  const filters: unknown[] = [];
  for (const raw of list.slice(0, 20)) {
    try {
      filters.push(JSON.parse(raw));
    } catch {
      // ignore malformed values from the URL
    }
  }
  const min = Number(params.pmin);
  const max = Number(params.pmax);
  if (params.pmin || params.pmax) {
    filters.push({
      price: {
        ...(params.pmin && Number.isFinite(min) ? { min } : {}),
        ...(params.pmax && Number.isFinite(max) ? { max } : {}),
      },
    });
  }
  return filters;
}
