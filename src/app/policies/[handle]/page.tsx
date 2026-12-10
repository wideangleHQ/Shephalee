import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getPolicies, storeConnected } from "@/lib/shopify";
import { LEGACY } from "@/lib/site";

type Props = { params: Promise<{ handle: string }> };

async function find(handle: string) {
  return Object.values(await getPolicies()).find((p) => p?.handle === handle) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!storeConnected) return {};
  const p = await find((await params).handle);
  return p ? { title: `${p.title} — SHEPHALEE` } : {};
}

export default async function PolicyPage({ params }: Props) {
  const { handle } = await params;
  if (!storeConnected) redirect(LEGACY);
  const policy = await find(handle);
  if (!policy) notFound();
  return (
    <article className="page policy">
      <h1 className="page-title">{policy.title}</h1>
      {/* Policy text as published in the store's legal settings. */}
      <div className="rich" dangerouslySetInnerHTML={{ __html: policy.body }} />
    </article>
  );
}
