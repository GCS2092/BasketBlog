import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByAuthorSlug, getAuthors } from "@/lib/strapi";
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
  const authors = await getAuthors();
  const author = authors.find((item) => item.slug === resolvedParams.slug);
  const name = author?.name ?? "Auteur";

  return {
    title: `${name} | BasketBlog`,
    description: `Articles ecrits par ${name}.`,
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const resolvedParams = await params;
  const [articles, authors] = await Promise.all([
    getArticlesByAuthorSlug(resolvedParams.slug),
    getAuthors(),
  ]);
  const author = authors.find((item) => item.slug === resolvedParams.slug);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/authors">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">{author?.name ?? "Auteur"}</h1>
          <span />
        </div>
        {author?.bio ? (
          <p className="mb-6 text-sm text-zinc-600">{author.bio}</p>
        ) : null}

        {articles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
            Aucun article pour cet auteur.
          </div>
        ) : (
          <ArticleGrid articles={articles} />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
