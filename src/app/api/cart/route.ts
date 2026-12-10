import { getCart } from "@/lib/cart";
import { storeConnected } from "@/lib/shopify";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!storeConnected) return Response.json({ count: null });
  try {
    const cart = await getCart();
    return Response.json({ count: cart?.totalQuantity ?? 0 });
  } catch {
    return Response.json({ count: null }, { status: 502 });
  }
}
