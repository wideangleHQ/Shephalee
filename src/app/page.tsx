import Image from "next/image";
import Link from "next/link";
import CraftVideoSlider from "@/components/CraftVideoSlider";
import FlagshipStore from "@/components/FlagshipStore";
import LatestEditCarousel from "@/components/LatestEditCarousel";
import Preloader from "@/components/Preloader";
import ServiceBenefits from "@/components/ServiceBenefits";
import { fromShopify } from "@/components/ProductCard";
import { getAllProducts, getCollections, storeConnected } from "@/lib/shopify";
import { campaign, editorial, featuredCollections, legacyProducts, textiles, type Photo } from "@/lib/homepage";
import { categories, href, pages, SPECIAL_HANDLES } from "@/lib/site";
import { craftVideos } from "@/lib/videos";

// Every section reads from the store when connected and is omitted when its data is missing.
async function loadHome() {
  if (!storeConnected) {
    return {
      heroCollection: { handle: featuredCollections[0].handle, title: featuredCollections[0].title },
      latest: legacyProducts.filter((p) => p.available),
    };
  }

  const [collections, newest] = await Promise.all([
    getCollections().catch(() => []),
    getAllProducts({ sort: "newest" }).catch(() => null),
  ]);

  const latest = (newest?.products ?? [])
    .filter((p) => p.availableForSale)
    .map(fromShopify);
  const firstCollection = collections.find((c) => !SPECIAL_HANDLES.has(c.handle) && c.image);

  return {
    heroCollection: firstCollection
      ? { handle: firstCollection.handle, title: firstCollection.title }
      : { handle: featuredCollections[0].handle, title: featuredCollections[0].title },
    latest,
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
      placeholder="blur"
      className="cover"
      style={{ objectPosition: photo.pos }}
      data-placeholder={photo.placeholder}
    />
  );
}

export default async function Home() {
  const { heroCollection, latest } = await loadHome();

  return (
    <>
      <Preloader />

      {/* 01 — Campaign hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <Picture photo={campaign.hero} sizes="100vw" priority />
        </div>
        <div className="hero-copy">
          <h1 id="hero-title" className="display">{heroCollection.title}</h1>
          <Link className="btn btn-light" href={href.collection(heroCollection.handle)}>Discover</Link>
        </div>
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

      {/* 03 — Editorial vertical video slider */}
      <CraftVideoSlider videos={craftVideos} />

      {/* 04 — The Latest Edit */}
      <LatestEditCarousel products={latest} />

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

      <FlagshipStore />
    </>
  );
}
