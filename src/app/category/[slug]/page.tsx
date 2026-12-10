import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ListingView, { type Params } from "@/components/ListingView";
import { getCollectionProducts, parseFilters, parseSort, storeConnected } from "@/lib/shopify";
import { categories } from "@/lib/site";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<Params> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  return c ? { title: `${c.navLabel} — SHEPHALEE` } : {};
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  if (!storeConnected) redirect(category.legacy);

  const sp = await searchParams;
  const sort = parseSort(sp.sort);
  const collection = await getCollectionProducts(category.slug, {
    sort,
    filters: parseFilters(sp),
    after: typeof sp.after === "string" ? sp.after : undefined,
  });

  return (
    <ListingView
      path={`/category/${category.slug}`}
      params={sp}
      page={collection ?? { products: [], filters: [], pageInfo: { hasNextPage: false, endCursor: null } }}
      sort={sort}
      head={
        <header className="page-head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link> <span aria-hidden="true">/</span> <span aria-current="page">{category.navLabel}</span>
          </nav>
          <h1 className="page-title">{category.navLabel}</h1>
          {collection?.description && <p className="page-intro">{collection.description}</p>}
        </header>
      }
      empty={
        <p>
          {collection ? "No pieces match these filters." : `${category.navLabel} will appear here soon.`}{" "}
          <Link href="/shop">Browse all pieces</Link>
        </p>
      }
    />
  );
}
