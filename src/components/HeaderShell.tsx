"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";

type HeaderContextValue = {
  activeMenu: string | null;
  setActiveMenu: (menu: string | null) => void;
};

const HeaderContext = createContext<HeaderContextValue>({
  activeMenu: null,
  setActiveMenu: () => {},
});

export function useHeaderMenu() {
  return useContext(HeaderContext);
}

// Overlays the full-viewport campaign hero on the homepage unless a mega menu is expanded.
export default function HeaderShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const classes = [
    "site-header",
    isHome && !activeMenu ? "is-overlay" : "",
    isHome ? "is-home" : "",
    activeMenu ? "is-expanded" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <HeaderContext.Provider value={{ activeMenu, setActiveMenu }}>
      <header className={classes}>{children}</header>
    </HeaderContext.Provider>
  );
}
