import type { Metadata } from "next";
import Link from "next/link";
import {
  getArticlesByCategorySlug,
  getCategories,
} from "@/lib/strapi";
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
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === resolvedParams.slug);
  const name = category?.name ?? "Categorie";

  return {
    title: `${name} | BasketBlog`,
    description: `Articles de la categorie ${name}.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const resolvedParams = await params;
  const [articles, categories] = await Promise.all([
    getArticlesByCategorySlug(resolvedParams.slug),
    getCategories(),
  ]);
  const category = categories.find((item) => item.slug === resolvedParams.slug);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/categories">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">
            {category?.name ?? "Categorie"}
          </h1>
          <span />
        </div>

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
            Aucun article pour cette categorie.
          </div>
        ) : (
          <ArticleGrid articles={articles} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
