"use client";

import Link from "next/link";
import { useRef } from "react";
import type { NavItem } from "./NavMenu";

// Mobile drawer built on <dialog>: native focus containment, Escape to close, inert page behind.
export default function MobileMenu({ items, utility, search }: { items: NavItem[]; utility: { label: string; href: string }[]; search: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="menu-toggle" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" aria-label="Open menu">
        <span className="menu-bars" aria-hidden="true" />
        <span className="menu-label">Menu</span>
      </button>
      <dialog ref={dialog} className="drawer" aria-label="Menu" onClick={(e) => e.target === dialog.current && close()}>
        <div className="drawer-inner">
          <div className="drawer-head">
            <span className="label">Menu</span>
            <button type="button" className="drawer-close" onClick={close}>Close</button>
          </div>
          {search && (
            <form role="search" action="/search" className="drawer-search" onSubmit={close}>
              <label htmlFor="m-search" className="sr-only">Search products</label>
              <input id="m-search" name="q" type="search" placeholder="Search" autoComplete="off" />
              <button type="submit">Search</button>
            </form>
          )}
          <ul className="drawer-list">
            {items.map((item) =>
              "children" in item ? (
                <li key={item.label}>
                  <details>
                    <summary>{item.label}</summary>
                    <ul>
                      {item.children.map((c) =>
                        c.sublinks ? (
                          <li key={c.label} className="drawer-subgroup">
                            <span className="drawer-subhead">{c.label}</span>
                            <ul>
                              {c.sublinks.map((sub) => (
                                <li key={sub.label}><Link href={sub.href} onClick={close}>{sub.label}</Link></li>
                              ))}
                            </ul>
                          </li>
                        ) : (
                          <li key={c.label}><Link href={c.href} onClick={close}>{c.label}</Link></li>
                        ),
                      )}
                      {item.viewAll && (
                        <li><Link href={item.viewAll.href} onClick={close}>{item.viewAll.label}</Link></li>
                      )}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}><Link href={item.href} onClick={close}>{item.label}</Link></li>
              ),
            )}
          </ul>
          <ul className="drawer-utility">
            {utility.map((u) => (
              <li key={u.label}><Link href={u.href} onClick={close}>{u.label}</Link></li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
