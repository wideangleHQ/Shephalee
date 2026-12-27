"use client";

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

// Solid white header with black text across all pages, expanding cleanly when a mega menu opens.
export default function HeaderShell({ children }: { children: ReactNode }) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const classes = ["site-header", activeMenu ? "is-expanded" : ""].filter(Boolean).join(" ");

  return (
    <HeaderContext.Provider value={{ activeMenu, setActiveMenu }}>
      <header className={classes}>{children}</header>
    </HeaderContext.Provider>
  );
}
