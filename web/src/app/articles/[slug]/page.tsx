import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/strapi";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

type PageProps = {
  params: { slug: string } | Promise<{ slug: string }>;
};

const buildDescription = (content: string) => {
  const plain = content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const article = await getArticleBySlug(resolvedParams.slug);

  if (!article) {
    return {
      title: "Article introuvable | BasketBlog",
      description: "Cet article n'existe pas ou n'est plus disponible.",
    };
  }

  const description = article.content
    ? buildDescription(article.content)
    : "Article BasketBlog.";

  return {
    title: `${article.title} | BasketBlog`,
    description,
    openGraph: {
      title: article.title,
      description,
      images: article.coverUrl ? [article.coverUrl] : [],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const resolvedParams = await params;
  const article = await getArticleBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between text-xs text-zinc-500">
          <Link className="text-sm font-semibold text-zinc-900" href="/articles">
            ← Retour
          </Link>
          <span>{article.date}</span>
        </div>
        {article.coverUrl || article.externalCoverUrl ? (
          <img
            className="mb-6 h-56 w-full rounded-2xl object-cover"
            src={article.coverUrl ?? article.externalCoverUrl}
            alt={article.coverAlt ?? article.title}
          />
        ) : null}
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {article.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
          {article.category && article.categorySlug ? (
            <Link
              className="rounded-full bg-zinc-100 px-3 py-1"
              href={`/categories/${article.categorySlug}`}
            >
              {article.category}
            </Link>
          ) : article.category ? (
            <span className="rounded-full bg-zinc-100 px-3 py-1">
              {article.category}
            </span>
          ) : null}
          {article.author && article.authorSlug ? (
            <Link
              className="rounded-full bg-zinc-100 px-3 py-1"
              href={`/authors/${article.authorSlug}`}
            >
              {article.author}
            </Link>
          ) : article.author ? (
            <span className="rounded-full bg-zinc-100 px-3 py-1">
              {article.author}
            </span>
          ) : null}
          {article.tags?.length
            ? article.tags.map((tag) => (
                <Link
                  key={tag.slug}
                  className="rounded-full bg-zinc-100 px-3 py-1"
                  href={`/tags/${tag.slug}`}
                >
                  {tag.name}
                </Link>
              ))
            : null}
        </div>
        {article.content ? (
          <div
            className="mt-6 text-sm leading-7 text-zinc-700"
            dangerouslySetInnerHTML={{
              __html: article.content,
            }}
          />
        ) : (
          <p className="mt-6 text-sm text-zinc-600">
            Contenu vide pour le moment.
          </p>
        )}
        {article.externalImages?.length ? (
          <div className="mt-8">
            <h2 className="text-lg font-semibold">Galerie</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {article.externalImages.map((url, index) => (
                <img
                  key={`${url}-${index}`}
                  className="h-48 w-full rounded-xl object-cover"
                  src={url}
                  alt={`Illustration ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
