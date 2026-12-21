"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { useHeaderMenu } from "./HeaderShell";

export type MegaLink = { label: string; href: string; note?: string; children?: MegaLink[] };
export type MegaPhoto = { src: string | StaticImageData; alt: string; pos?: string };
export type MegaArticle = { title: string; href: string; excerpt?: string | null; image?: { url: string; altText: string | null } | null };

export type MegaMenuData = {
  shopCategories: MegaLink[];
  shopCollections: MegaLink[];
  shopAllHref: string;
  collectionsAllHref: string;
  featuredCollection: { title: string; description?: string; href: string; photo: MegaPhoto };
  craftLinks: MegaLink[];
  craftTextiles: { name: string; note: string }[];
  craftFeature: { heading: string; copy: string; ctaLabel: string; ctaHref: string; photo: MegaPhoto };
  storyLinks: MegaLink[];
  storyFeature: { heading: string; copy: string; ctaLabel: string; ctaHref: string; photo: MegaPhoto };
  journalHref: string;
  journalPhoto: MegaPhoto;
  articles: MegaArticle[];
  visitHref: string;
  consultHref: string;
};

type MenuKey = "shop" | "craft" | "story" | "journal";

export function HeaderNavWrapper({
  data,
  leftSlot,
  centerSlot,
  rightUtilitySlot,
}: {
  data: MegaMenuData;
  leftSlot: ReactNode;
  centerSlot: ReactNode;
  rightUtilitySlot: ReactNode;
}) {
  const { activeMenu, setActiveMenu } = useHeaderMenu();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (key: MenuKey) => {
    clearTimer();
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    clearTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 120);
  };

  const closeImmediately = () => {
    clearTimer();
    setActiveMenu(null);
  };

  useEffect(() => {
    if (!activeMenu) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        wrapperRef.current?.querySelector<HTMLButtonElement>(`[data-mega-trigger="${activeMenu}"]`)?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [activeMenu, setActiveMenu]);

  useEffect(() => () => clearTimer(), []);

  const triggerProps = (key: MenuKey, label: string) => ({
    type: "button" as const,
    "data-mega-trigger": key,
    "aria-expanded": activeMenu === key,
    "aria-controls": `mega-panel-${key}`,
    className: activeMenu === key ? "nav-trigger is-active" : "nav-trigger",
    onMouseEnter: () => openMenu(key),
    onFocus: () => openMenu(key),
    onClick: () => (activeMenu === key ? closeImmediately() : openMenu(key)),
    children: label,
  });

  return (
    <div
      ref={wrapperRef}
      className="header-region"
      onMouseLeave={scheduleClose}
      onMouseEnter={clearTimer}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          closeImmediately();
        }
      }}
    >
      <div className="header-inner">
        <div className="header-left">
          {leftSlot}
          <nav className="header-nav" aria-label="Shop and craft">
            <ul className="nav-list">
              <li>
                <button {...triggerProps("shop", "Shop")} />
              </li>
              <li>
                <button {...triggerProps("craft", "Craft")} />
              </li>
              <li>
                <a href={data.consultHref} className="nav-trigger" onMouseEnter={closeImmediately}>
                  Consult
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {centerSlot}

        <div className="header-right">
          <nav className="header-nav" aria-label="Brand and editorial">
            <ul className="nav-list">
              <li>
                <button {...triggerProps("story", "Our Story")} />
              </li>
              <li>
                <button {...triggerProps("journal", "Journal")} />
              </li>
              <li>
                <Link href={data.visitHref} className="nav-trigger" onMouseEnter={closeImmediately}>
                  Visit Us
                </Link>
              </li>
            </ul>
          </nav>
          {rightUtilitySlot}
        </div>
      </div>

      {/* Full-width editorial mega menu */}
      <div
        className={`mega-menu${activeMenu ? " is-open" : ""}`}
        aria-hidden={!activeMenu}
      >
        {activeMenu === "shop" && (
          <div id="mega-panel-shop" className="mega-panel mega-shop" role="region" aria-label="Shop">
            <div className="mega-col">
              <p className="mega-label">Categories</p>
              <ul className="mega-links">
                {data.shopCategories.map((item) =>
                  item.children ? (
                    <li key={item.label} className="mega-group">
                      <span className="mega-group-label">{item.label}</span>
                      <ul className="mega-sublinks">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link href={sub.href} onClick={closeImmediately}>
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ) : (
                    <li key={item.label}>
                      <Link href={item.href} onClick={closeImmediately}>
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              <Link href={data.shopAllHref} className="text-link mega-all" onClick={closeImmediately}>
                View All Creations
              </Link>
            </div>

            <div className="mega-feature-media-col">
              <Link href={data.featuredCollection.href} className="mega-feature-card" onClick={closeImmediately}>
                <span className="mega-feature-img-wrap">
                  <Image
                    src={data.featuredCollection.photo.src}
                    alt={data.featuredCollection.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 34vw, 100vw"
                    className="cover zoom"
                    style={data.featuredCollection.photo.pos ? { objectPosition: data.featuredCollection.photo.pos } : undefined}
                  />
                </span>
                <span className="mega-feature-caption">
                  <span className="mega-feature-title">{data.featuredCollection.title}</span>
                  {data.featuredCollection.description && (
                    <span className="mega-feature-desc">{data.featuredCollection.description}</span>
                  )}
                  <span className="text-link">Discover Collection</span>
                </span>
              </Link>
            </div>

            <div className="mega-col">
              <p className="mega-label">Collections</p>
              <ul className="mega-links">
                {data.shopCollections.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} onClick={closeImmediately}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={data.collectionsAllHref} className="text-link mega-all" onClick={closeImmediately}>
                All Collections
              </Link>
            </div>
          </div>
        )}

        {activeMenu === "craft" && (
          <div id="mega-panel-craft" className="mega-panel mega-editorial" role="region" aria-label="Craft">
            <div className="mega-col mega-craft-col">
              <p className="mega-label">Signature Craft</p>
              <ul className="mega-links">
                {data.craftLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} onClick={closeImmediately}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <dl className="mega-textiles">
                {data.craftTextiles.map((t) => (
                  <div key={t.name}>
                    <dt>{t.name}</dt>
                    <dd>{t.note}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mega-split-feature">
              <Link href={data.craftFeature.ctaHref} className="mega-split-img" onClick={closeImmediately} tabIndex={-1} aria-hidden="true">
                <Image
                  src={data.craftFeature.photo.src}
                  alt={data.craftFeature.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="cover zoom"
                  style={data.craftFeature.photo.pos ? { objectPosition: data.craftFeature.photo.pos } : undefined}
                />
              </Link>
              <div className="mega-split-copy">
                <h3 className="title">{data.craftFeature.heading}</h3>
                <p>{data.craftFeature.copy}</p>
                <Link href={data.craftFeature.ctaHref} className="text-link" onClick={closeImmediately}>
                  {data.craftFeature.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeMenu === "story" && (
          <div id="mega-panel-story" className="mega-panel mega-editorial" role="region" aria-label="Our Story">
            <div className="mega-col">
              <p className="mega-label">The House</p>
              <ul className="mega-links">
                {data.storyLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} onClick={closeImmediately}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mega-split-feature">
              <Link href={data.storyFeature.ctaHref} className="mega-split-img" onClick={closeImmediately} tabIndex={-1} aria-hidden="true">
                <Image
                  src={data.storyFeature.photo.src}
                  alt={data.storyFeature.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="cover zoom"
                  style={data.storyFeature.photo.pos ? { objectPosition: data.storyFeature.photo.pos } : undefined}
                />
              </Link>
              <div className="mega-split-copy">
                <h3 className="title">{data.storyFeature.heading}</h3>
                <p>{data.storyFeature.copy}</p>
                <Link href={data.storyFeature.ctaHref} className="text-link" onClick={closeImmediately}>
                  {data.storyFeature.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeMenu === "journal" && (
          <div id="mega-panel-journal" className="mega-panel mega-editorial" role="region" aria-label="Journal">
            <div className="mega-col">
              <p className="mega-label">Shephalee&apos;s World</p>
              {data.articles.length > 0 ? (
                <ul className="mega-links">
                  {data.articles.map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} onClick={closeImmediately}>
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mega-note">Editorial stories, runway moments and craft notes from the house.</p>
              )}
              <Link href={data.journalHref} className="text-link mega-all" onClick={closeImmediately}>
                Explore the Journal
              </Link>
            </div>

            <div className="mega-split-feature">
              <Link href={data.journalHref} className="mega-split-img" onClick={closeImmediately} tabIndex={-1} aria-hidden="true">
                <Image
                  src={data.journalPhoto.src}
                  alt={data.journalPhoto.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="cover zoom"
                  style={data.journalPhoto.pos ? { objectPosition: data.journalPhoto.pos } : undefined}
                />
              </Link>
              <div className="mega-split-copy">
                <h3 className="title">Stories from the House of Shephalee</h3>
                <p>Discover collections, exhibitions, and reflections on handwoven Indian couture.</p>
                <Link href={data.journalHref} className="text-link" onClick={closeImmediately}>
                  Read the Journal
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
