import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ListingView, { type Params } from "@/components/ListingView";
import { getCollectionProducts, parseFilters, parseLimit, parseSort, storeConnected } from "@/lib/shopify";
import { href, SPECIAL_HANDLES } from "@/lib/site";

type Props = { params: Promise<{ handle: string }>; searchParams: Promise<Params> };

const load = (handle: string, sp: Params) =>
  getCollectionProducts(handle, {
    sort: parseSort(sp.sort),
    filters: parseFilters(sp),
    first: parseLimit(sp.limit),
  });

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!storeConnected) return {};
  const c = await load((await params).handle, {});
  return c ? { title: `${c.title} — SHEPHALEE`, description: c.description || undefined } : {};
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { handle } = await params;
  if (!storeConnected) redirect(href.collection(handle));
  if (SPECIAL_HANDLES.has(handle)) redirect(handle === "all" ? "/shop" : `/category/${handle}`);
  const sp = await searchParams;
  const collection = await load(handle, sp);
  if (!collection) notFound();

  return (
    <>
      <section className={`collection-hero${collection.image ? "" : " no-image"}`} aria-labelledby="collection-title">
        {collection.image && (
          <div className="collection-hero-media">
            <Image
              src={collection.image.url}
              alt={collection.image.altText ?? ""}
              fill
              priority
              sizes="100vw"
              className="cover"
            />
          </div>
        )}
        <div className="collection-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/collections">Collections</Link> <span aria-hidden="true">/</span>{" "}
            <span aria-current="page">{collection.title}</span>
          </nav>
          <h1 id="collection-title" className="display">{collection.title}</h1>
          {/* Collection story as written in the store (merchant-authored HTML). */}
          {collection.descriptionHtml && (
            <div className="collection-story rich" dangerouslySetInnerHTML={{ __html: collection.descriptionHtml }} />
          )}
        </div>
      </section>
      <ListingView
        path={`/collections/${handle}`}
        params={sp}
        page={collection}
        sort={parseSort(sp.sort)}
        limit={parseLimit(sp.limit)}
        head={<h2 className="sr-only">Pieces in {collection.title}</h2>}
        empty={<p>No pieces match these filters. <Link href="/collections">Explore other collections</Link></p>}
      />
    </>
  );
}
