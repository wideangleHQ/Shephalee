"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { useHeaderMenu } from "./HeaderShell";

export type MegaLink = { label: string; href: string; note?: string; children?: MegaLink[] };
export type MegaPhoto = { src: string | StaticImageData; alt: string; pos?: string };

export type MegaMenuData = {
  shopCategories: MegaLink[];
  shopCollections: MegaLink[];
  shopAllHref: string;
  collectionsAllHref: string;
  featuredCollection: { title: string; description?: string; href: string; photo: MegaPhoto };
  craftLinks: MegaLink[];
  craftTextiles: { name: string; note: string }[];
  craftFeature: { heading: string; copy: string; ctaLabel: string; ctaHref: string; photo: MegaPhoto };
  consultHref: string;
};

type MenuKey = "shop" | "craft";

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
        wrapperRef.current?.querySelector<HTMLElement>(`[data-mega-trigger="${activeMenu}"]`)?.focus();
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
          <nav className="header-nav" aria-label="Primary">
            <ul className="nav-list">
              <li>
                <Link
                  href={data.shopAllHref}
                  data-mega-trigger="shop"
                  aria-expanded={activeMenu === "shop"}
                  aria-controls="mega-panel-shop"
                  className={activeMenu === "shop" ? "nav-trigger is-active" : "nav-trigger"}
                  onMouseEnter={() => openMenu("shop")}
                  onFocus={() => openMenu("shop")}
                  onClick={closeImmediately}
                >
                  Shop
                </Link>
              </li>
              <li>
                <button {...triggerProps("craft", "Craft")} />
              </li>
            </ul>
          </nav>
        </div>

        {centerSlot}

        <div className="header-right">
          <a href={data.consultHref} className="nav-trigger header-consult" onMouseEnter={closeImmediately}>
            Consult
          </a>
          {rightUtilitySlot}
        </div>
      </div>

      {/* Full-width editorial mega menu */}
      <div className={`mega-menu${activeMenu ? " is-open" : ""}`} aria-hidden={!activeMenu}>
        {activeMenu === "shop" && (
          <div id="mega-panel-shop" className="mega-panel mega-shop" role="region" aria-label="Shop">
            <div className="mega-col">
              <p className="mega-label">Categories</p>
              <ul className="mega-links">
                {data.shopCategories.map((item) =>
                  item.children ? (
                    <li key={item.label} className="mega-group">
                      <Link href={item.href} className="mega-group-label" onClick={closeImmediately}>
                        {item.label}
                      </Link>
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
      </div>
    </div>
  );
}
