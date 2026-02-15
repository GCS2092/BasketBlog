import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <Link className="text-sm font-semibold" href="/">
            ← Retour
          </Link>
          <h1 className="text-lg font-semibold">Connexion</h1>
          <span />
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600">
          La connexion se fait via l&apos;admin Strapi.
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              className="rounded-full bg-zinc-900 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-zinc-800"
              href="http://localhost:1337/admin"
            >
              Ouvrir Strapi
            </a>
            <Link
              className="rounded-full border border-zinc-300 px-5 py-3 text-center text-sm font-semibold text-zinc-700 hover:border-zinc-400"
              href="/articles"
            >
              Voir les articles
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
