import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getOnboarding } from "@/lib/strapi";

export default async function OnboardingPage() {
  const onboarding = await getOnboarding();

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Onboarding
          </p>
          <h1 className="mt-3 text-2xl font-semibold">
            {onboarding?.title ?? "Bienvenue sur BasketBlog"}
          </h1>
          <p className="mt-3 text-sm text-zinc-600">
            {onboarding?.intro ??
              "Voici les etapes pour configurer le contenu et verifier le site."}
          </p>

          {onboarding?.steps ? (
            <div
              className="mt-6 text-sm leading-7 text-zinc-700"
              dangerouslySetInnerHTML={{ __html: onboarding.steps }}
            />
          ) : (
            <ol className="mt-6 space-y-3 text-sm text-zinc-700">
              <li>1. Cree categories, tags et auteurs dans Strapi.</li>
              <li>2. Ajoute un article et une image.</li>
              <li>3. Publie et verifie l'affichage sur le site.</li>
            </ol>
          )}

          {onboarding?.checklist?.length ? (
            <div className="mt-8">
              <h2 className="text-lg font-semibold">Checklist</h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                {onboarding.checklist.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-zinc-900" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
