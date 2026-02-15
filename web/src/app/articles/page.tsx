import Link from "next/link";
import { fetchTags, getArticles, getAuthors, getCategories } from "@/lib/strapi";
import ArticleGrid from "@/components/ArticleGrid";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

type PageProps = {
  searchParams?: {
    page?: string;
    q?: string;
    category?: string;
    tag?: string;
    author?: string;
  } | Promise<{
    page?: string;
    q?: string;
    category?: string;
    tag?: string;
    author?: string;
  }>;
};

export default async function ArticlesPage({ searchParams }: PageProps) {
  const params = (await searchParams) ?? {};
  const [articles, categories, tags, authors] = await Promise.all([
    getArticles(),
    getCategories(),
    fetchTags(),
    getAuthors(),
  ]);
  const query = (params.q ?? "").trim();
  const selectedCategory = (params.category ?? "").trim();
  const selectedTag = (params.tag ?? "").trim();
  const selectedAuthor = (params.author ?? "").trim();
  const filtered = articles.filter((article) => {
    if (selectedCategory && article.categorySlug !== selectedCategory) {
      return false;
    }
    if (
      selectedTag &&
      !article.tags?.some((tag) => tag.slug === selectedTag)
    ) {
      return false;
    }
    if (selectedAuthor && article.authorSlug !== selectedAuthor) {
      return false;
    }
    if (query) {
      const haystack = `${article.title} ${article.excerpt}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    }
    return true;
  });
  const pageSize = 6;
  const currentPage = Math.max(1, Number(params.page ?? "1") || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(currentPage, totalPages);
  const startIndex = (page - 1) * pageSize;
  const pageItems = filtered.slice(startIndex, startIndex + pageSize);
  const buildHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedTag) params.set("tag", selectedTag);
    if (selectedAuthor) params.set("author", selectedAuthor);
    params.set("page", String(targetPage));
    return `/articles?${params.toString()}`;
  };
  const hasFilters =
    Boolean(query) ||
    Boolean(selectedCategory) ||
    Boolean(selectedTag) ||
    Boolean(selectedAuthor);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">Tous les articles</h1>
          <span />
        </div>
        <>
          <form className="mb-6 flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                className="w-full rounded-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-400"
                type="search"
                name="q"
                placeholder="Rechercher un article"
                defaultValue={query}
              />
              <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
                Rechercher
              </button>
              {hasFilters ? (
                <Link
                  className="rounded-full border border-zinc-300 px-5 py-3 text-center text-sm font-semibold text-zinc-700 hover:border-zinc-400"
                  href="/articles"
                >
                  Effacer
                </Link>
              ) : null}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <select
                className="w-full rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm"
                name="category"
                defaultValue={selectedCategory}
              >
                <option value="">Toutes les categories</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
              <select
                className="w-full rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm"
                name="tag"
                defaultValue={selectedTag}
              >
                <option value="">Tous les tags</option>
                {tags.map((tag) => (
                  <option key={tag.slug} value={tag.slug}>
                    {tag.name}
                  </option>
                ))}
              </select>
              <select
                className="w-full rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm"
                name="author"
                defaultValue={selectedAuthor}
              >
                <option value="">Tous les auteurs</option>
                {authors.map((author) => (
                  <option key={author.slug} value={author.slug}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>
          </form>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
              Aucun article trouve.
            </div>
          ) : (
            <>
              <p className="mb-4 text-xs text-zinc-500">
                {filtered.length} article{filtered.length > 1 ? "s" : ""}
              </p>
              <ArticleGrid articles={pageItems} />
              <div className="mt-10 flex items-center justify-between text-sm text-zinc-600">
                <Link
                  className={`rounded-full border px-4 py-2 ${
                    page <= 1
                      ? "pointer-events-none border-zinc-200 text-zinc-300"
                      : "border-zinc-300 text-zinc-700 hover:border-zinc-400"
                  }`}
                  href={buildHref(page - 1)}
                >
                  Precedent
                </Link>
                <span>
                  Page {page} / {totalPages}
                </span>
                <Link
                  className={`rounded-full border px-4 py-2 ${
                    page >= totalPages
                      ? "pointer-events-none border-zinc-200 text-zinc-300"
                      : "border-zinc-300 text-zinc-700 hover:border-zinc-400"
                  }`}
                  href={buildHref(page + 1)}
                >
                  Suivant
                </Link>
              </div>
            </>
          )}
        </>
      </main>
      <SiteFooter />
    </div>
  );
}
