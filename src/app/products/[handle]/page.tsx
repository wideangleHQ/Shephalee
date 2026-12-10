import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { fromShopify, ProductGrid } from "@/components/ProductCard";
import ProductPurchase from "@/components/ProductPurchase";
import { getPolicies, getProduct, getRecommendations, storeConnected, type Metafield } from "@/lib/shopify";
import { categories, href, pages, social } from "@/lib/site";

type Props = { params: Promise<{ handle: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!storeConnected) return {};
  const p = await getProduct((await params).handle);
  if (!p) return {};
  return {
    title: `${p.seo.title || p.title} — SHEPHALEE`,
    description: p.seo.description || p.description.slice(0, 160) || undefined,
    openGraph: p.images.nodes[0] ? { images: [p.images.nodes[0].url] } : undefined,
  };
}

// Metafield values as plain text; Shopify rich text is a JSON tree of text nodes.
function text(m: NonNullable<Metafield>): string {
  if (m.type !== "rich_text_field") return m.value;
  const walk = (n: { type?: string; value?: string; children?: unknown[] }): string =>
    n.value ?? (n.children ?? []).map((c) => walk(c as typeof n)).join(n.type === "root" ? "\n\n" : "");
  try {
    return walk(JSON.parse(m.value));
  } catch {
    return "";
  }
}

const ATTRIBUTE_LABELS: Record<string, string> = {
  colour: "Colour",
  fabric: "Fabric",
  craft: "Craft",
  pattern: "Pattern",
  blouse: "Blouse",
};

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  if (!storeConnected) redirect(href.product(handle));
  const product = await getProduct(handle);
  if (!product) notFound();

  const [related, policies] = await Promise.all([
    getRecommendations(product.id).catch(() => []),
    getPolicies().catch(() => null),
  ]);

  const fields = Object.fromEntries(product.metafields.filter((m) => m !== null).map((m) => [m.key, text(m).trim()]));
  const attributes = Object.entries(ATTRIBUTE_LABELS).filter(([key]) => fields[key]);
  const category = categories.find((c) => product.collections.nodes.some((n) => n.handle === c.slug));
  const images = product.images.nodes;

  return (
    <div className="pdp-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/shop">Shop</Link>
        {category && (
          <>
            {" "}<span aria-hidden="true">/</span> <Link href={`/category/${category.slug}`}>{category.navLabel}</Link>
          </>
        )}{" "}
        <span aria-hidden="true">/</span> <span aria-current="page">{product.title}</span>
      </nav>

      <div className="pdp">
        <div className="gallery" aria-label="Product images">
          {images.length ? (
            images.map((img, i) => (
              <figure key={img.url} className="gallery-item">
                <Image
                  src={img.url}
                  alt={img.altText || `${product.title}, image ${i + 1} of ${images.length}`}
                  width={img.width ?? 1200}
                  height={img.height ?? 1600}
                  priority={i === 0}
                  sizes={i === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 29vw, 100vw"}
                />
              </figure>
            ))
          ) : (
            <div className="card-noimg gallery-empty">Images coming soon</div>
          )}
        </div>

        <div className="pdp-info">
          <h1 className="pdp-title">{product.title}</h1>
          <ProductPurchase
            productId={product.id}
            title={product.title}
            options={product.options}
            variants={product.variants.nodes}
            fromPrice={product.priceRange.minVariantPrice}
          />

          <div className="pdp-details">
            {product.descriptionHtml && (
              <details open>
                <summary>Description</summary>
                {/* Merchant-authored product description from the store. */}
                <div className="rich" dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} />
              </details>
            )}
            {attributes.length > 0 && (
              <details>
                <summary>Fabric &amp; craft</summary>
                <dl className="attrs">
                  {attributes.map(([key, label]) => (
                    <div key={key}>
                      <dt>{label}</dt>
                      <dd>{fields[key]}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
            {fields.care && (
              <details>
                <summary>Care</summary>
                <p className="prewrap">{fields.care}</p>
              </details>
            )}
            {policies && (policies.shippingPolicy || policies.refundPolicy) && (
              <details>
                <summary>Delivery &amp; returns</summary>
                <ul className="link-list">
                  {policies.shippingPolicy && <li><Link href={`/policies/${policies.shippingPolicy.handle}`}>{policies.shippingPolicy.title}</Link></li>}
                  {policies.refundPolicy && <li><Link href={`/policies/${policies.refundPolicy.handle}`}>{policies.refundPolicy.title}</Link></li>}
                </ul>
              </details>
            )}
          </div>

          <p className="pdp-help">
            Questions about this piece? <a href={pages.contact}>Contact us</a> or <a href={social.whatsapp}>message us on WhatsApp</a>.
          </p>
        </div>
      </div>

      {fields.story && (
        <section className="pdp-story" aria-labelledby="story-title">
          <h2 id="story-title" className="title">The story</h2>
          <p className="prewrap">{fields.story}</p>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-tight" aria-labelledby="related-title">
          <h2 id="related-title" className="section-title">You may also like</h2>
          <ProductGrid products={related.map(fromShopify)} />
        </section>
      )}
    </div>
  );
}
