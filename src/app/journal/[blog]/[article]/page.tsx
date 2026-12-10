import type { Metadata } from "next";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { getArticle, storeConnected } from "@/lib/shopify";
import { pages } from "@/lib/site";

type Props = { params: Promise<{ blog: string; article: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!storeConnected) return {};
  const { blog, article } = await params;
  const a = await getArticle(blog, article);
  return a ? { title: `${a.title} — SHEPHALEE`, description: a.excerpt ?? undefined } : {};
}

export default async function ArticlePage({ params }: Props) {
  if (!storeConnected) redirect(pages.journal);
  const { blog, article } = await params;
  const a = await getArticle(blog, article);
  if (!a) notFound();
  return (
    <article className="page policy">
      <h1 className="page-title">{a.title}</h1>
      <p className="article-date">
        <time dateTime={a.publishedAt}>{new Date(a.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long" })}</time>
      </p>
      {a.image && (
        <Image
          src={a.image.url}
          alt={a.image.altText ?? ""}
          width={a.image.width ?? 1200}
          height={a.image.height ?? 800}
          priority
          sizes="(min-width: 800px) 760px, 100vw"
          className="article-image"
        />
      )}
      {/* Merchant-authored article body from the store. */}
      <div className="rich" dangerouslySetInnerHTML={{ __html: a.contentHtml }} />
    </article>
  );
}
