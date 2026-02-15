// import type { Core } from '@strapi/strapi';

export default {
  register() {},
  async bootstrap({ strapi }) {
    const existingArticles = await strapi.entityService.findMany(
      'api::article.article',
      { limit: 1 }
    );
    const existingArticle = Array.isArray(existingArticles)
      ? existingArticles[0]
      : existingArticles;

    if (!existingArticle) {
      const now = new Date();

      const ensureCategory = async (name: string, slug: string) => {
        const foundItems = await strapi.entityService.findMany(
          'api::category.category',
          { filters: { slug }, limit: 1 }
        );
        const found = Array.isArray(foundItems) ? foundItems[0] : foundItems;
        if (found) return found;
        return strapi.entityService.create('api::category.category', {
          data: {
            name,
            slug,
            publishedAt: now,
          },
        });
      };

      const ensureTag = async (name: string, slug: string) => {
        const foundItems = await strapi.entityService.findMany('api::tag.tag', {
          filters: { slug },
          limit: 1,
        });
        const found = Array.isArray(foundItems) ? foundItems[0] : foundItems;
        if (found) return found;
        return strapi.entityService.create('api::tag.tag', {
          data: {
            name,
            slug,
          },
        });
      };

      const ensureAuthor = async (
        name: string,
        slug: string,
        bio: string
      ) => {
        const foundItems = await strapi.entityService.findMany(
          'api::author.author',
          { filters: { slug }, limit: 1 }
        );
        const found = Array.isArray(foundItems) ? foundItems[0] : foundItems;
        if (found) return found;
        return strapi.entityService.create('api::author.author', {
          data: {
            name,
            slug,
            bio,
          },
        });
      };

      const [analyse, entrainement, lifestyle] = await Promise.all([
        ensureCategory('Analyse', 'analyse'),
        ensureCategory('Entrainement', 'entrainement'),
        ensureCategory('Lifestyle', 'lifestyle'),
      ]);

      const [tagTactique, tagSkills, tagMental] = await Promise.all([
        ensureTag('Tactique', 'tactique'),
        ensureTag('Skills', 'skills'),
        ensureTag('Mental', 'mental'),
      ]);

      const [authorCoach, authorAnalyst] = await Promise.all([
        ensureAuthor(
          'Coach Malik',
          'coach-malik',
          'Coach et analyste, specialise dans le developpement des jeunes.'
        ),
        ensureAuthor(
          'Aminata Diop',
          'aminata-diop',
          'Journaliste sportive et observatrice des championnats locaux.'
        ),
      ]);

      await strapi.entityService.create('api::article.article', {
        data: {
          title: 'Lire une defense en zone',
          slug: 'lire-une-defense-en-zone',
          excerpt:
            'Une methode simple pour identifier les espaces et creer des tirs ouverts.',
          content:
            '<p>La defense en zone oblige a bouger le ballon vite et a creer des angles.</p><h2>Les 3 repères</h2><p>1. Occuper les postes hauts<br/>2. Fixer puis renverser<br/>3. Attaquer les intervalles</p>',
          externalCoverUrl:
            'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
          externalImages: [
            'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=1200&q=80',
          ],
          category: analyse.id,
          tags: [tagTactique.id, tagMental.id],
          author: authorCoach.id,
          publishedAt: now,
        },
      });

      await strapi.entityService.create('api::article.article', {
        data: {
          title: 'Routine tir en 30 minutes',
          slug: 'routine-tir-30-minutes',
          excerpt:
            'Un plan court mais efficace pour progresser a chaque seance.',
          content:
            '<p>Commence par 5 minutes de coordination, puis enchaine sur des tirs en rythme.</p><h2>Routine</h2><p>1. 50 tirs a mi-distance<br/>2. 30 tirs en mouvement<br/>3. 20 tirs a 3 points</p>',
          externalCoverUrl:
            'https://images.unsplash.com/photo-1509027572446-af8401acfdc3?auto=format&fit=crop&w=1200&q=80',
          externalImages: [
            'https://images.unsplash.com/photo-1474494819794-3d4de0eb2f82?auto=format&fit=crop&w=1200&q=80',
          ],
          category: entrainement.id,
          tags: [tagSkills.id],
          author: authorCoach.id,
          publishedAt: now,
        },
      });

      await strapi.entityService.create('api::article.article', {
        data: {
          title: 'Recuperation et nutrition',
          slug: 'recuperation-et-nutrition',
          excerpt:
            'Les bases alimentaires pour garder l’energie et recuperer plus vite.',
          content:
            '<p>Hydratation, sommeil et repas equilibres sont les piliers.</p><h2>Conseils</h2><p>1. Boire regulierement<br/>2. Privilegier les glucides complexes<br/>3. Dormir 7-8 heures</p>',
          externalCoverUrl:
            'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
          externalImages: [
            'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80',
          ],
          category: lifestyle.id,
          tags: [tagMental.id],
          author: authorAnalyst.id,
          publishedAt: now,
        },
      });
    }

    const onboardingItems = await strapi.entityService.findMany(
      'api::onboarding.onboarding',
      { limit: 1 }
    );
    const onboarding = Array.isArray(onboardingItems)
      ? onboardingItems[0]
      : onboardingItems;

    if (!onboarding) {
      await strapi.entityService.create('api::onboarding.onboarding', {
        data: {
          title: 'Bienvenue sur BasketBlog',
          intro:
            "Ce guide explique comment ajouter du contenu et verifier l'affichage.",
          steps:
            '<h2>Etape 1: Creer les bases</h2><p>Ajoute categories, tags et auteurs.</p><h2>Etape 2: Creer un article</h2><p>Renseigne le titre, le resume et le contenu. Ajoute une image via upload ou URL.</p><h2>Etape 3: Publier</h2><p>Clique sur Publish, puis verifie le site.</p>',
          checklist: [
            'Categorie creee',
            'Tags ajoutes',
            'Auteur cree',
            'Article publie',
            'Image ajoutee',
          ],
        },
      });
    }
  },
};
