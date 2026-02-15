import Link from "next/link";

type SiteHeaderProps = {
  home?: boolean;
};

export default function SiteHeader({ home }: SiteHeaderProps) {
  const articlesHref = home ? "#articles" : "/articles";
  const categoriesHref = home ? "#categories" : "/categories";
  const newsletterHref = home ? "#newsletter" : "/";

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-4 px-4 py-4 sm:px-6">
        <Link className="flex items-center gap-3" href="/">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-sm font-semibold text-white">
            BB
          </span>
          <span className="block">
            <span className="block text-sm font-semibold">BasketBlog</span>
            <span className="block text-xs text-zinc-500">
              Actus, analyses, entrainement
            </span>
          </span>
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-6 md:flex">
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link className="hover:text-zinc-900" href={articlesHref}>
            Articles
          </Link>
          <Link className="hover:text-zinc-900" href={categoriesHref}>
            Categories
          </Link>
          <Link className="hover:text-zinc-900" href="/tags">
            Tags
          </Link>
          <Link className="hover:text-zinc-900" href="/authors">
            Auteurs
          </Link>
          <Link className="hover:text-zinc-900" href="/onboarding">
            Onboarding
          </Link>
          <Link className="hover:text-zinc-900" href={newsletterHref}>
            Newsletter
          </Link>
          </nav>
          <form action="/articles" className="flex items-center" method="get">
            <input
              className="w-44 rounded-full border border-zinc-200 px-3 py-2 text-xs outline-none focus:border-zinc-400"
              type="search"
              name="q"
              placeholder="Rechercher"
            />
          </form>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <Link
            className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-300"
            href="/login"
          >
            Connexion
          </Link>
          <details className="relative md:hidden">
            <summary className="list-none rounded-full border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-44 rounded-xl border border-zinc-200 bg-white p-2 shadow-md">
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href={articlesHref}
              >
                Articles
              </Link>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href={categoriesHref}
              >
                Categories
              </Link>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href="/tags"
              >
                Tags
              </Link>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href="/authors"
              >
                Auteurs
              </Link>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href="/onboarding"
              >
                Onboarding
              </Link>
              <Link
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                href={newsletterHref}
              >
                Newsletter
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
