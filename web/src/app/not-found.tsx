import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Erreur 404
          </p>
          <h1 className="mt-3 text-2xl font-semibold">
            Page introuvable
          </h1>
          <p className="mt-3 text-sm text-zinc-600">
            La page que tu cherches n&apos;existe pas ou a ete deplacee.
          </p>
          <Link
            className="mt-6 inline-flex rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
            href="/"
          >
            Retour a l&apos;accueil
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
