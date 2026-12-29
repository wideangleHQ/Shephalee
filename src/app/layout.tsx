import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import MobileBottomNav from "@/components/MobileBottomNav";
import ScrollReveal from "@/components/ScrollReveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { accountUrl, storeConnected } from "@/lib/shopify";
import { href, LEGACY } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display",
  display: "swap",
});
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://shephalee.com"),
  title: "SHEPHALEE — Handwoven Indian Couture",
  description:
    "Sarees, lehengas, Nizami suits, concept sarees and contemporary fashion from SHEPHALEE, crafted from handwoven Indian silk, tissue silk, tussar and cotton.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the preloader's inline script sets data-preloader / --preload on <html> before hydration
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the homepage intro is skipped (reduced motion only),
            so those visitors never see a flash of the preloader. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.preloader='skip'}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <ScrollReveal />
        <SiteFooter />
        <MobileBottomNav
          shopHref={href.shop()}
          bagHref={href.bag()}
          accountHref={accountUrl ?? `${LEGACY}/profile`}
          live={storeConnected}
        />
      </body>
    </html>
  );
}
