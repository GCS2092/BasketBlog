import type { Metadata } from "next";
import Link from "next/link";
import { fetchTags, getArticlesByTagSlug } from "@/lib/strapi";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleGrid from "@/components/ArticleGrid";

type PageProps = {
  params: { slug: string } | Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const tags = await fetchTags();
  const tag = tags.find((item) => item.slug === resolvedParams.slug);
  const name = tag?.name ?? "Tag";

  return {
    title: `${name} | BasketBlog`,
    description: `Articles associes au tag ${name}.`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const resolvedParams = await params;
  const [articles, tags] = await Promise.all([
    getArticlesByTagSlug(resolvedParams.slug),
    fetchTags(),
  ]);
  const tag = tags.find((item) => item.slug === resolvedParams.slug);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/tags">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">{tag?.name ?? "Tag"}</h1>
          <span />
        </div>

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
            Aucun article pour ce tag.
          </div>
        ) : (
          <ArticleGrid articles={articles} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
