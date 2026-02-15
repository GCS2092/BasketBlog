import Link from "next/link";
import { getCategories } from "@/lib/strapi";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">Categories</h1>
          <span />
        </div>

        {categories.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
            Aucune categorie. Cree des categories dans Strapi.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm font-semibold text-zinc-700 hover:border-zinc-300"
                href={`/categories/${category.slug}`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
