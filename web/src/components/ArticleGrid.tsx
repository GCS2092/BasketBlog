import Link from "next/link";
import type { ArticleSummary } from "@/lib/strapi";

type ArticleGridProps = {
  articles: ArticleSummary[];
};

export default function ArticleGrid({ articles }: ArticleGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <article
          key={article.slug}
          className="flex h-full flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
        >
          {article.coverUrl || article.externalCoverUrl ? (
            <img
              className="h-40 w-full rounded-xl object-cover"
              src={article.coverUrl ?? article.externalCoverUrl}
              alt={article.coverAlt ?? article.title}
            />
          ) : (
            <div className="h-40 w-full rounded-xl bg-zinc-100" />
          )}
          <div className="flex items-center justify-between text-xs text-zinc-500">
            {article.categorySlug ? (
              <Link
                className="rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700"
                href={`/categories/${article.categorySlug}`}
              >
                {article.category}
              </Link>
            ) : (
              <span className="rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700">
                {article.category}
              </span>
            )}
            <span>{article.date}</span>
          </div>
          <h3 className="text-lg font-semibold">{article.title}</h3>
          <p className="text-sm leading-6 text-zinc-600">{article.excerpt}</p>
          <Link
            className="mt-auto text-left text-sm font-semibold text-zinc-900 hover:text-zinc-700"
            href={`/articles/${article.slug}`}
          >
            Lire la suite →
          </Link>
        </article>
      ))}
    </div>
  );
}
