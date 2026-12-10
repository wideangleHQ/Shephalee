import { redirect } from "next/navigation";
import { storeConnected } from "@/lib/shopify";
import { href } from "@/lib/site";

// Runs outside this segment's loading boundary, so the redirect keeps a real 307 status.
export default function ShopLayout({ children }: { children: React.ReactNode }) {
  if (!storeConnected) redirect(href.shop());
  return children;
}
