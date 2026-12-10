import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCollections, storeConnected } from "@/lib/shopify";
import { href, SPECIAL_HANDLES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Collections — SHEPHALEE",
  description: "Discover SHEPHALEE's collections.",
};

export default async function CollectionsPage() {
  if (!storeConnected) redirect(href.collections());
  const collections = (await getCollections()).filter((c) => !SPECIAL_HANDLES.has(c.handle));

  return (
    <div className="page">
      <header className="page-head is-centered">
        <h1 className="page-title">Collections</h1>
      </header>
      {collections.length ? (
        <ul className="collection-grid">
          {collections.map((c, i) => (
            <li key={c.handle}>
              <Link href={`/collections/${c.handle}`} className="collection-tile">
                <span className="collection-media">
                  {c.image ? (
                    <Image
                      src={c.image.url}
                      alt={c.image.altText ?? ""}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      priority={i < 3}
                      className="cover zoom"
                    />
                  ) : (
                    <span className="collection-noimg" aria-hidden="true">{c.title}</span>
                  )}
                </span>
                <span className="collection-name">{c.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty"><p>New collections will be announced here. <Link href="/shop">Shop all pieces</Link></p></div>
      )}
    </div>
  );
}
