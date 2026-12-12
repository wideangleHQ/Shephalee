import Image from "next/image";
import Link from "next/link";
import CraftVideoSlider from "@/components/CraftVideoSlider";
import Preloader from "@/components/Preloader";
import { fromShopify, ProductGrid, type CardData } from "@/components/ProductCard";
import { getArticles, getCollectionProducts, getCollections, storeConnected } from "@/lib/shopify";
import { campaign, editorial, featuredCollections, legacyProducts, textiles, type Photo } from "@/lib/homepage";
import { categories, href, HOMEPAGE_COLLECTION, pages, SIGNATURE_COLLECTION, social, SPECIAL_HANDLES } from "@/lib/site";
import { craftVideos } from "@/lib/videos";

type Selection = { title: string; products: CardData[] };
type Feature = {
  handle: string;
  title: string;
  description?: string;
  photo: { src: Photo["img"] | string; alt: string; pos?: string; placeholder?: boolean };
};

// Every section reads from the store when connected and is omitted when its data is missing.
async function loadHome() {
  if (!storeConnected) {
    return {
      features: featuredCollections.map((c): Feature => ({ ...c, photo: { ...c.photo, src: c.photo.img } })),
      selected: { title: "Selected for you", products: legacyProducts } as Selection | null,
      signature: null as Selection | null,
      articles: [],
    };
  }

  const eight = () => ({ sort: "featured" as const, filters: [], first: 8 });
  const [collections, homepage, signature, articles] = await Promise.all([
    getCollections().catch(() => []),
    getCollectionProducts(HOMEPAGE_COLLECTION, eight()).catch(() => null),
    getCollectionProducts(SIGNATURE_COLLECTION, eight()).catch(() => null),
    getArticles().catch(() => []),
  ]);

  const shown = new Set(homepage?.products.map((p) => p.id));
  const distinct = signature?.products.filter((p) => !shown.has(p.id)) ?? [];

  return {
    features: collections
      .filter((c) => !SPECIAL_HANDLES.has(c.handle) && c.image)
      .slice(0, 3)
      .map(
        (c): Feature => ({
          handle: c.handle,
          title: c.title,
          description: c.description || undefined,
          photo: { src: c.image!.url, alt: c.image!.altText ?? "" },
        }),
      ),
    selected: homepage?.products.length ? { title: "Selected for you", products: homepage.products.map(fromShopify) } : null,
    signature: distinct.length >= 2 ? { title: signature!.title, products: distinct.slice(0, 4).map(fromShopify) } : null,
    articles,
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
  const { features, selected, signature, articles } = await loadHome();
  const heroCollection = features[0] ?? featuredCollections[0];
  const saree = categories.find((c) => c.slug === "saree")!;
  const lehenga = categories.find((c) => c.slug === "lehenga")!;
  const concept = categories.find((c) => c.slug === "concept-saree")!;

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

      {/* 04 — Featured collections */}
      {features.length > 0 && (
        <section className="features" aria-labelledby="col-title">
          <div className="section-head">
            <h2 id="col-title" className="section-title">Featured collections</h2>
            <Link className="text-link" href={href.collections()}>View all</Link>
          </div>
          <div className={`feature-grid count-${features.length}`}>
            {features.map((f) => (
              <article key={f.handle} className="feature">
                <Link href={href.collection(f.handle)} className="feature-media" tabIndex={-1} aria-hidden="true">
                  <Image
                    src={f.photo.src}
                    alt={f.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 60vw, (min-width: 640px) 50vw, 100vw"
                    className="cover zoom"
                    style={{ objectPosition: f.photo.pos }}
                    data-placeholder={f.photo.placeholder}
                  />
                </Link>
                <div className="feature-copy">
                  <h3 className="display">{f.title}</h3>
                  {f.description && <p>{f.description}</p>}
                  <Link className="text-link" href={href.collection(f.handle)} aria-label={`Discover ${f.title}`}>
                    Discover
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 04 — Selected for you */}
      {selected && <Products id="selected-title" selection={selected} />}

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

      {/* 06 — Editorial campaign */}
      <section className="campaign" aria-labelledby="campaign-title">
        <div className="campaign-media">
          <Picture photo={campaign.feature} sizes="100vw" />
        </div>
        <div className="campaign-copy">
          <h2 id="campaign-title" className="display">Six yards of sheer brilliance</h2>
          <p>A traditional costume statement manifesting perfect amalgamation of authentic age-old motifs with modern touch.</p>
          <Link className="text-link" href={href.category(saree)}>Explore sarees</Link>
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
          {[lehenga, concept].map((c) => (
            <Link key={c.slug} href={href.category(c)} className="story-media" tabIndex={-1} aria-hidden="true">
              <Image src={c.img} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 35vw, 48vw" className="cover zoom" style={{ objectPosition: "50% 30%" }} />
            </Link>
          ))}
        </section>
      )}

      {/* 08 — The house */}
      <section className="house" aria-labelledby="house-title">
        <div className="house-media">
          <Picture photo={editorial.house} sizes="100vw" />
        </div>
        <div className="house-copy">
          <h2 id="house-title" className="title">The house of Shephalee</h2>
          <p>
            Shephalee began as an effect of deliberations, dialogue, sheer passion, and a thirst to showcase our
            handwoven fabrics to the world in a new avatar.
          </p>
          <p className="label">Founder: Dr. Itirani Samanta</p>
          <a className="text-link" href={pages.story}>Our story</a>
        </div>
      </section>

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

      {/* 10 — Connect */}
      <section className="connect" aria-labelledby="connect-title">
        <div className="connect-media">
          <Picture photo={editorial.connect} sizes="(min-width: 1024px) 55vw, 100vw" />
        </div>
        <div className="connect-copy">
          <h2 id="connect-title" className="title">Connect with Shephalee</h2>
          <p>Questions about a piece, an order or a bespoke design? Write to us, or book an appointment.</p>
          <div className="connect-actions">
            <a className="btn btn-dark" href={social.whatsapp} rel="noopener">WhatsApp us</a>
            <a className="btn" href={pages.bespoke}>Book an appointment</a>
            <a className="btn" href={pages.contact}>Contact us</a>
          </div>
          <p className="label">#shephaleetribe</p>
          <ul className="inline-links" aria-label="Social channels">
            <li><a className="text-link" href={social.instagram} rel="noopener">Instagram</a></li>
            <li><a className="text-link" href={social.facebook} rel="noopener">Facebook</a></li>
            <li><a className="text-link" href={social.pinterest} rel="noopener">Pinterest</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
