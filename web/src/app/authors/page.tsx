import Link from "next/link";
import { getAuthors } from "@/lib/strapi";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default async function AuthorsPage() {
  const authors = await getAuthors();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">Auteurs</h1>
          <span />
        </div>

        {authors.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
            Aucun auteur. Cree des auteurs dans Strapi.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => (
              <Link
                key={author.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 hover:border-zinc-300"
                href={`/authors/${author.slug}`}
              >
                <p className="text-base font-semibold">{author.name}</p>
                {author.bio ? (
                  <p className="mt-2 text-xs text-zinc-500">{author.bio}</p>
                ) : null}
              </Link>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
