"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type NavLink = { label: string; href: string; sublinks?: NavLink[] };
export type NavItem = NavLink | { label: string; children: NavLink[]; viewAll?: NavLink };

// Desktop primary navigation. Dropdowns open on hover, click/tap or keyboard; Escape and outside clicks close them.
export default function NavMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const root = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      root.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
      setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <ul ref={root} className="nav-list">
      {items.map((item) =>
        "children" in item ? (
          <li
            key={item.label}
            className="nav-drop"
            onMouseEnter={() => setOpen(item.label)}
            onMouseLeave={() => setOpen(null)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(null)}
          >
            <button
              type="button"
              data-menu={item.label}
              aria-expanded={open === item.label}
              aria-controls={`menu-${item.label}`}
              onClick={() => setOpen(open === item.label ? null : item.label)}
            >
              {item.label}
              <span className="caret" aria-hidden="true" />
            </button>
            <div id={`menu-${item.label}`} className="nav-panel" hidden={open !== item.label}>
              <ul>
                {item.children.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} onClick={() => setOpen(null)}>{c.label}</Link>
                  </li>
                ))}
              </ul>
              {item.viewAll && (
                <Link className="nav-panel-all" href={item.viewAll.href} onClick={() => setOpen(null)}>
                  {item.viewAll.label}
                </Link>
              )}
            </div>
          </li>
        ) : (
          <li key={item.label}>
            <Link href={item.href}>{item.label}</Link>
          </li>
        ),
      )}
    </ul>
  );
}
