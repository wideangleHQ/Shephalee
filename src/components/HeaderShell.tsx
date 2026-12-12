"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Overlays the full-viewport campaign hero on the homepage; inner pages keep the solid light header.
export default function HeaderShell({ children }: { children: ReactNode }) {
  const isHome = usePathname() === "/";
  return <header className={isHome ? "site-header is-overlay" : "site-header"}>{children}</header>;
}
