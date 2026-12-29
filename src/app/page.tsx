import Image from "next/image";
import Link from "next/link";
import storyLehengaImg from "@/assets/Website Images/Lehenga/DSC03311 copy.jpg";
import storyLehengaAltImg from "@/assets/Website Images/Lehenga/DSC03173 copy.jpg";
import CraftVideoSlider from "@/components/CraftVideoSlider";
import FlagshipStore from "@/components/FlagshipStore";
import HeroSlideshow from "@/components/HeroSlideshow";
import LatestEditCarousel from "@/components/LatestEditCarousel";
import Preloader from "@/components/Preloader";
import ServiceBenefits from "@/components/ServiceBenefits";
import WorldCollections from "@/components/WorldCollections";
import { fromShopify, ProductGrid, type CardData } from "@/components/ProductCard";
import ShephaleeSelection from "@/components/ShephaleeSelection";
import { buildSelection, type SelectionItem } from "@/lib/selection";
import { getAllProducts, getArticles, getCollectionProducts, getSelectionProducts, storeConnected } from "@/lib/shopify";
import { editorial, heroSlides, latestEditProducts, textiles, worldCollections, type Photo } from "@/lib/homepage";
import { categories, href, pages, SIGNATURE_COLLECTION } from "@/lib/site";
import { craftVideos } from "@/lib/videos";

type Selection = { title: string; products: CardData[] };

// The Latest Edit is a hand-picked pair rather than an automatic "newest" feed; order here is the display order.
const LATEST_EDIT_HANDLES = ["maroon-pattachitra-art-ivory-tussar-silk", "ivory-tribal-pattern-silk-saree"];

// Every section reads from the store when connected and is omitted when its data is missing.
async function loadHome() {
  if (!storeConnected) {
    return {
      latest: latestEditProducts,
      signature: null as Selection | null,
      articles: [],
      selection: [] as SelectionItem[],
    };
  }

  const eight = () => ({ sort: "featured" as const, filters: [], first: 8 });
  const [newest, signature, articles, selectionProducts] = await Promise.all([
    getAllProducts({ sort: "newest", first: 100 }).catch(() => null),
    getCollectionProducts(SIGNATURE_COLLECTION, eight()).catch(() => null),
    getArticles().catch(() => []),
    getSelectionProducts().catch(() => []),
  ]);

  const distinct = signature?.products ?? [];
  const byHandle = new Map((newest?.products ?? []).filter((p) => p.availableForSale).map((p) => [p.handle, p]));
  const latest = LATEST_EDIT_HANDLES.map((h) => byHandle.get(h)).filter((p) => p !== undefined).map(fromShopify);

  return {
    latest,
    signature: distinct.length >= 2 ? { title: signature!.title, products: distinct.slice(0, 4).map(fromShopify) } : null,
    articles,
    selection: buildSelection(selectionProducts),
  };
}

function Picture({ photo, sizes, priority }: { photo: Photo; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={photo.img}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={photo.img.blurDataURL ? "blur" : undefined}
      className="cover"
      style={{ objectPosition: photo.pos }}
      data-placeholder={photo.placeholder}
    />
  );
}

function Products({ id, selection }: { id: string; selection: Selection }) {
  return (
    <section className="section section-tight" aria-labelledby={id}>
      <div className="section-head">
        <h2 id={id} className="section-title">{selection.title}</h2>
        <Link className="text-link" href={href.shop()}>View all</Link>
      </div>
      <ProductGrid products={selection.products} />
    </section>
  );
}

export default async function Home() {
  const { latest, signature, articles, selection } = await loadHome();
  const lehenga = categories.find((c) => c.slug === "lehenga")!;
  const concept = categories.find((c) => c.slug === "concept-saree")!;

  return (
    <>
      <Preloader />

      {/* 01 — Campaign hero */}
      <section className="hero" aria-label="Campaign showcase">
        <HeroSlideshow slides={heroSlides} />
      </section>

      {/* 02 — Categories */}
      <section className="section" aria-labelledby="cat-title">
        <header className="cat-head">
          <h2 id="cat-title" className="title">Explore by category</h2>
        </header>
        <ul className="cat-cards">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={href.category(c)} className="cat">
                <span className="cat-media">
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 32vw, 48vw"
                    className="cover zoom"
                    style={{ objectPosition: c.pos ?? "50% 25%" }}
                  />
                </span>
                <span className="cat-label">{c.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 02b — The Shephalee Selection (live Shopify products; omitted when none qualify) */}
      <ShephaleeSelection items={selection} viewAllHref={href.shop()} />

      {/* 03 — Editorial vertical video slider */}
      <CraftVideoSlider videos={craftVideos} />

      {/* 04 — The Latest Edit */}
      <LatestEditCarousel products={latest} />

      {/* 05 — Curated editorial collections */}
      <WorldCollections collections={worldCollections} />

      <ServiceBenefits />

      {/* 05 — Craft */}
      <section className="section split" aria-labelledby="craft-title">
        <div className="split-media">
          <Picture photo={editorial.craft} sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
        <div className="split-copy craft-copy">
          <h2 id="craft-title" className="title">The art behind every creation</h2>
          <p>Encounter finest handcrafted fashion statements revealing a whole new dimension of Indian craftsmanship with pride.</p>
          <dl className="textiles">
            {textiles.map((t) => (
              <div key={t.name}>
                <dt>{t.name}</dt>
                <dd>{t.note}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={pages.fashionStatement}>Our Fashion Statement</a>
        </div>
      </section>

      {/* 07 — Signature pieces, or a second collection story when there is no distinct selection */}
      {signature ? (
        <Products id="signature-title" selection={signature} />
      ) : (
        <section className="story" aria-labelledby="story-title">
          <div className="story-copy">
            <h2 id="story-title" className="title">Shephalee lehenga</h2>
            <p>
              A combination of elegant sustainable fabric, modern silhouettes, and a depiction of our spellbinding
              artistry are what define Shephalee lehengas.
            </p>
            <div className="story-links">
              <Link className="text-link" href={href.category(lehenga)}>Shop lehengas</Link>
              <Link className="text-link" href={href.category(concept)}>Shop concept sarees</Link>
            </div>
          </div>
          {[
            { cat: lehenga, img: storyLehengaImg, pos: "50% 25%" },
            { cat: concept, img: storyLehengaAltImg, pos: "50% 25%" },
          ].map(({ cat, img, pos }) => (
            <Link key={cat.slug} href={href.category(cat)} className="story-media" tabIndex={-1} aria-hidden="true">
              <Image src={img} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 35vw, 48vw" className="cover zoom" style={{ objectPosition: pos }} />
            </Link>
          ))}
        </section>
      )}

      {/* 08 — Flagship store */}
      <FlagshipStore />

      {/* 09 — Journal: only published store articles */}
      {articles.length > 0 && (
        <section className="section section-tight is-centered" aria-labelledby="journal-title">
          <h2 id="journal-title" className="section-title">From the journal</h2>
          <ul className="journal-grid">
            {articles.map((a) => (
              <li key={`${a.blog.handle}/${a.handle}`}>
                <Link href={`/journal/${a.blog.handle}/${a.handle}`} className="collection-tile">
                  <span className="collection-media">
                    {a.image ? (
                      <Image src={a.image.url} alt={a.image.altText ?? ""} fill sizes="(min-width: 700px) 31vw, 100vw" className="cover zoom" />
                    ) : (
                      <span className="collection-noimg" aria-hidden="true">{a.title}</span>
                    )}
                  </span>
                  <span className="collection-name">{a.title}</span>
                  {a.excerpt && <span className="journal-excerpt">{a.excerpt}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
