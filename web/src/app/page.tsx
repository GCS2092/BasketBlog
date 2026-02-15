import Link from "next/link";
import { fetchTags, getArticles } from "@/lib/strapi";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default async function Home() {
  const articles = await getArticles();
  const tags = await fetchTags();
  const featured = articles[0];
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader home />

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:pt-16">
        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Le blog 100% basket
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Analyse, entrainement et culture basket, chaque semaine.
            </h1>
            <p className="text-base leading-7 text-zinc-600 sm:text-lg">
              BasketBlog rassemble les meilleures analyses et conseils pour
              progresser. Un contenu clair, moderne et 100% responsive.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
                href="#articles"
              >
                Lire les derniers articles
              </Link>
              <Link
                className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 hover:border-zinc-400"
                href="/login"
              >
                Proposer un article
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                +120 analyses publiees
              </span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                4 auteurs actifs
              </span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                2 newsletters / mois
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Article a la une
              </p>
              {featured ? (
                <>
                  {featured.coverUrl || featured.externalCoverUrl ? (
                    <img
                      className="h-40 w-full rounded-2xl object-cover"
                      src={featured.coverUrl ?? featured.externalCoverUrl}
                      alt={featured.coverAlt ?? featured.title}
                    />
                  ) : (
                    <div className="h-40 w-full rounded-2xl bg-zinc-100" />
                  )}
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
                    {featured.title}
                  </h2>
                  <p className="text-sm leading-6 text-zinc-600">
                    {featured.excerpt}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                    <span className="rounded-full bg-zinc-100 px-3 py-1">
                      {featured.category}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-3 py-1">
                      {featured.date}
                    </span>
                  </div>
                  <Link
                    className="w-full rounded-full border border-zinc-900 px-5 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white sm:w-auto text-center"
                    href={`/articles/${featured.slug}`}
                  >
                    Lire l'article
                  </Link>
                </>
              ) : (
                <>
                  <div className="h-40 w-full rounded-2xl bg-zinc-100" />
                  <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
                    Aucun article publie
                  </h2>
                  <p className="text-sm leading-6 text-zinc-600">
                    Cree un article dans Strapi pour l'afficher ici.
                  </p>
                  <Link
                    className="w-full rounded-full border border-zinc-900 px-5 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white sm:w-auto text-center"
                    href="/login"
                  >
                    Ouvrir l'admin
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

        <section id="categories" className="mt-14 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">
              Themes populaires
            </h3>
            <Link
              className="text-xs font-semibold text-zinc-600 hover:text-zinc-900"
              href="/tags"
            >
              Voir tous les tags →
            </Link>
          </div>
          {tags.length === 0 ? (
            <p className="text-sm text-zinc-500">
              Ajoute des tags dans Strapi pour les afficher ici.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <Link
                  key={tag.slug}
                  className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-300"
                  href={`/tags/${tag.slug}`}
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          )}
        </section>

        <section id="articles" className="mt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-semibold text-zinc-900">
              Derniers articles
            </h3>
            <Link
              className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-300 text-center"
              href="/articles"
            >
              Voir tout
            </Link>
          </div>
          {articles.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
              Aucun article pour le moment. Cree un premier article dans
              l&apos;admin Strapi, puis actualise la page.
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    <span className="rounded-full bg-zinc-100 px-3 py-1 font-semibold text-zinc-700">
                      {article.category}
                    </span>
                    <span>{article.date}</span>
                  </div>
                  <h4 className="text-lg font-semibold text-zinc-900">
                    {article.title}
                  </h4>
                  <p className="text-sm leading-6 text-zinc-600">
                    {article.excerpt}
                  </p>
                  <Link
                    className="mt-auto text-left text-sm font-semibold text-zinc-900 hover:text-zinc-700"
                    href={`/articles/${article.slug}`}
                  >
                    Lire la suite →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>

        <section
          id="newsletter"
          className="mt-14 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10"
        >
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-zinc-900">
                Newsletter BasketBlog
              </h3>
              <p className="text-sm leading-6 text-zinc-600">
                Reco du weekend, analyses video et plans d'entrainement.
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row">
              <input
                className="w-full rounded-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-400"
                placeholder="Ton email"
                type="email"
              />
              <button className="rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800">
                S'inscrire
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
