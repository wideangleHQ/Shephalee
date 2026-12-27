import Image from "next/image";
import Link from "next/link";
import type { WorldCollection } from "@/lib/homepage";

export default function WorldCollections({ collections }: { collections: WorldCollection[] }) {
  return (
    <section className="section world" aria-labelledby="world-title">
      <header className="world-head">
        <h2 id="world-title" className="title">Explore the World of Shephalee</h2>
        <p className="world-sub">Four expressions of tradition, artistry and celebration.</p>
      </header>
      <ul className="world-grid">
        {collections.map((c) => (
          <li key={c.id}>
            <Link href={c.href} className="world-card">
              <span className="world-media">
                <Image
                  src={c.img}
                  alt={c.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 24vw, 48vw"
                  className="cover world-img"
                  style={{ objectPosition: c.pos }}
                />
              </span>
              <span className="world-copy">
                <span className="world-script" lang="hi">{c.script}</span>
                <span className="world-name">{c.name}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
