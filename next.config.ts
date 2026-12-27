import type { NextConfig } from "next";

// Old shephalee.com category URLs (/category/indian-couture?subcategory=N) map onto the new category routes.
const legacyCategories: [string, string, string][] = [
  ["indian-couture", "18", "saree"],
  ["indian-couture", "19", "lehenga"],
  ["indian-couture", "20", "nizami-suit"],
  ["indian-couture", "21", "concept-saree"],
  ["accessories", "22", "long-coat"],
  ["indian-couture", "23", "contemporary-fashion"],
];

const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com" }],
    qualities: [70, 75, 85],
  },
  async redirects() {
    return [
      ...legacyCategories.map(([path, id, slug]) => ({
        source: `/category/${path}`,
        has: [{ type: "query" as const, key: "subcategory", value: id }],
        destination: `/category/${slug}`,
        permanent: true,
      })),
      { source: "/category/indian-couture", destination: "/shop", permanent: true },
      // Live-site product URLs; resolves when the Shopify handle matches the old slug.
      { source: "/product/:slug", destination: "/products/:slug", permanent: true },
      { source: "/cart", destination: "/bag", permanent: true },
    ];
  },
};

export default config;
