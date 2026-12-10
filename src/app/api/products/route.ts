import { getProductsByIds, storeConnected } from "@/lib/shopify";

// Live product data for the guest wishlist. Accepts only Shopify product IDs.
export async function GET(req: Request) {
  if (!storeConnected) return Response.json({ products: [] });
  const ids = (new URL(req.url).searchParams.get("ids") ?? "")
    .split(",")
    .filter((id) => /^gid:\/\/shopify\/Product\/\d+$/.test(id))
    .slice(0, 50);
  try {
    return Response.json({ products: await getProductsByIds(ids) });
  } catch {
    return Response.json({ error: "The store could not be reached." }, { status: 502 });
  }
}
