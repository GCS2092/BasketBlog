type StrapiArticleEntity = {
  id: number;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
};

type StrapiCollectionResponse<T> = {
  data?: T[];
};

type StrapiTagEntity = {
  id: number;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
};

type StrapiCategoryEntity = {
  id: number;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
};

type StrapiAuthorEntity = {
  id: number;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
};

export type ArticleSummary = {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  category: string;
  categorySlug?: string;
  coverUrl?: string;
  coverAlt?: string;
  externalCoverUrl?: string;
  tags?: Array<{ name: string; slug: string }>;
  author?: string;
  authorSlug?: string;
};

export type ArticleDetail = {
  title: string;
  slug: string;
  content: string;
  date: string;
  coverUrl?: string;
  coverAlt?: string;
  externalCoverUrl?: string;
  externalImages?: string[];
  category?: string;
  categorySlug?: string;
  tags?: Array<{ name: string; slug: string }>;
  author?: string;
  authorSlug?: string;
};

export type TagSummary = {
  name: string;
  slug: string;
};

export type CategorySummary = {
  name: string;
  slug: string;
};

export type AuthorSummary = {
  name: string;
  slug: string;
  bio?: string;
};

export type OnboardingData = {
  title?: string;
  intro?: string;
  steps?: string;
  checklist?: string[];
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";

const ARTICLE_POPULATE =
  "populate[0]=cover&populate[1]=category&populate[2]=tags&populate[3]=author";

const formatDate = (value?: string) => {
  if (!value) return "Date inconnue";
  const date = new Date(value);
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getAttributes = (item?: Record<string, unknown>) =>
  (item?.attributes as Record<string, unknown>) ?? item ?? {};

const getOneRelation = (relation?: Record<string, unknown>) => {
  if (!relation) return null;
  if (relation.data) {
    if (Array.isArray(relation.data)) return relation.data[0] ?? null;
    return relation.data as Record<string, unknown>;
  }
  return relation;
};

const getManyRelation = (relation?: Record<string, unknown>) => {
  if (!relation) return [];
  if (Array.isArray(relation)) return relation;
  if (Array.isArray(relation.data)) return relation.data;
  return [];
};

const getCoverUrl = (attributes: Record<string, unknown>) => {
  const cover = attributes.cover as Record<string, unknown> | undefined;
  if (!cover) return undefined;
  if (typeof cover.url === "string") return cover.url;
  if (cover.data && typeof cover.data === "object") {
    const coverData = cover.data as Record<string, unknown>;
    const coverAttributes = getAttributes(coverData);
    if (typeof coverAttributes.url === "string") return coverAttributes.url;
  }
  return undefined;
};

const getCoverAlt = (attributes: Record<string, unknown>) => {
  const cover = attributes.cover as Record<string, unknown> | undefined;
  if (!cover) return undefined;
  if (typeof cover.alternativeText === "string") return cover.alternativeText;
  if (cover.data && typeof cover.data === "object") {
    const coverData = cover.data as Record<string, unknown>;
    const coverAttributes = getAttributes(coverData);
    if (typeof coverAttributes.alternativeText === "string") {
      return coverAttributes.alternativeText;
    }
  }
  return undefined;
};

const getCategory = (attributes: Record<string, unknown>) => {
  const rel = getOneRelation(attributes.category as Record<string, unknown>);
  const relAttr = getAttributes(rel ?? undefined);
  return {
    name: (relAttr.name as string | undefined) ?? "Article",
    slug: relAttr.slug as string | undefined,
  };
};

const getAuthor = (attributes: Record<string, unknown>) => {
  const rel = getOneRelation(attributes.author as Record<string, unknown>);
  const relAttr = getAttributes(rel ?? undefined);
  return {
    name: relAttr.name as string | undefined,
    slug: relAttr.slug as string | undefined,
  };
};

const getTagList = (attributes: Record<string, unknown>) => {
  const rel = getManyRelation(attributes.tags as Record<string, unknown>);
  return rel
    .map((item) => {
      const itemAttr = getAttributes(item as Record<string, unknown>);
      return {
        name: (itemAttr.name as string | undefined) ?? "Tag",
        slug: (itemAttr.slug as string | undefined) ?? "",
      };
    })
    .filter((tag) => tag.slug);
};

const getMediaUrl = (path?: string) => {
  if (!path) return undefined;
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
};

export async function getArticles(): Promise<ArticleSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/articles?sort=publishedAt:desc&${ARTICLE_POPULATE}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiArticleEntity>;
    const items = payload.data ?? [];

    return items
      .map((item) => {
        const attributes = getAttributes(item);
        const category = getCategory(attributes);
        const author = getAuthor(attributes);
        return {
          title: (attributes.title as string | undefined) ?? "Sans titre",
          slug:
            (attributes.slug as string | undefined) ?? `article-${item.id}`,
          excerpt:
            (attributes.excerpt as string | undefined) ??
            "Aucun resume pour le moment.",
          date: formatDate(attributes.publishedAt as string | undefined),
          category: category.name,
          categorySlug: category.slug,
          coverUrl: getMediaUrl(getCoverUrl(attributes)),
          coverAlt: getCoverAlt(attributes),
          externalCoverUrl: attributes.externalCoverUrl as string | undefined,
          tags: getTagList(attributes),
          author: author.name,
          authorSlug: author.slug,
        };
      })
      .filter((item) => item.slug);
  } catch {
    return [];
  }
}

export async function getArticleBySlug(
  slug: string
): Promise<ArticleDetail | null> {
  try {
    const response = await fetch(
      `${API_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(
        slug
      )}&${ARTICLE_POPULATE}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiArticleEntity>;
    const item = payload.data?.[0];

    if (!item) return null;

    const attributes = getAttributes(item);
    const category = getCategory(attributes);
    const author = getAuthor(attributes);
    return {
      title: (attributes.title as string | undefined) ?? "Sans titre",
      slug: (attributes.slug as string | undefined) ?? slug,
      content: (attributes.content as string | undefined) ?? "",
      date: formatDate(attributes.publishedAt as string | undefined),
      coverUrl: getMediaUrl(getCoverUrl(attributes)),
      coverAlt: getCoverAlt(attributes),
      externalCoverUrl: attributes.externalCoverUrl as string | undefined,
      externalImages: Array.isArray(attributes.externalImages)
        ? (attributes.externalImages as string[])
        : [],
      category: category.name,
      categorySlug: category.slug,
      tags: getTagList(attributes),
      author: author.name,
      authorSlug: author.slug,
    };
  } catch {
    return null;
  }
}

export async function fetchTags(): Promise<TagSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/tags?sort=name:asc`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiTagEntity>;
    const items = payload.data ?? [];

    return items
      .map((item) => {
        const attributes = getAttributes(item);
        return {
          name: (attributes.name as string | undefined) ?? "Tag",
          slug:
            (attributes.slug as string | undefined) ?? `tag-${item.id}`,
        };
      })
      .filter((item) => item.slug);
  } catch {
    return [];
  }
}

export async function getCategories(): Promise<CategorySummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/categories?sort=name:asc`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiCategoryEntity>;
    const items = payload.data ?? [];

    return items
      .map((item) => {
        const attributes = getAttributes(item);
        return {
          name: (attributes.name as string | undefined) ?? "Categorie",
          slug:
            (attributes.slug as string | undefined) ?? `category-${item.id}`,
        };
      })
      .filter((item) => item.slug);
  } catch {
    return [];
  }
}

export async function getAuthors(): Promise<AuthorSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/authors?sort=name:asc`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiAuthorEntity>;
    const items = payload.data ?? [];

    return items
      .map((item) => {
        const attributes = getAttributes(item);
        return {
          name: (attributes.name as string | undefined) ?? "Auteur",
          slug:
            (attributes.slug as string | undefined) ?? `author-${item.id}`,
          bio: (attributes.bio as string | undefined) ?? "",
        };
      })
      .filter((item) => item.slug);
  } catch {
    return [];
  }
}

export async function getArticlesByCategorySlug(
  slug: string
): Promise<ArticleSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/articles?filters[category][slug][$eq]=${encodeURIComponent(
        slug
      )}&sort=publishedAt:desc&${ARTICLE_POPULATE}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiArticleEntity>;
    const items = payload.data ?? [];

    return items.map((item) => {
      const attributes = getAttributes(item);
      const category = getCategory(attributes);
      const author = getAuthor(attributes);
      return {
        title: (attributes.title as string | undefined) ?? "Sans titre",
        slug:
          (attributes.slug as string | undefined) ?? `article-${item.id}`,
        excerpt:
          (attributes.excerpt as string | undefined) ??
          "Aucun resume pour le moment.",
        date: formatDate(attributes.publishedAt as string | undefined),
        category: category.name,
        categorySlug: category.slug,
        coverUrl: getMediaUrl(getCoverUrl(attributes)),
        coverAlt: getCoverAlt(attributes),
        externalCoverUrl: attributes.externalCoverUrl as string | undefined,
        tags: getTagList(attributes),
        author: author.name,
        authorSlug: author.slug,
      };
    });
  } catch {
    return [];
  }
}

export async function getArticlesByTagSlug(
  slug: string
): Promise<ArticleSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/articles?filters[tags][slug][$eq]=${encodeURIComponent(
        slug
      )}&sort=publishedAt:desc&${ARTICLE_POPULATE}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiArticleEntity>;
    const items = payload.data ?? [];

    return items.map((item) => {
      const attributes = getAttributes(item);
      const category = getCategory(attributes);
      const author = getAuthor(attributes);
      return {
        title: (attributes.title as string | undefined) ?? "Sans titre",
        slug:
          (attributes.slug as string | undefined) ?? `article-${item.id}`,
        excerpt:
          (attributes.excerpt as string | undefined) ??
          "Aucun resume pour le moment.",
        date: formatDate(attributes.publishedAt as string | undefined),
        category: category.name,
        categorySlug: category.slug,
        coverUrl: getMediaUrl(getCoverUrl(attributes)),
        coverAlt: getCoverAlt(attributes),
        externalCoverUrl: attributes.externalCoverUrl as string | undefined,
        tags: getTagList(attributes),
        author: author.name,
        authorSlug: author.slug,
      };
    });
  } catch {
    return [];
  }
}

export async function getArticlesByAuthorSlug(
  slug: string
): Promise<ArticleSummary[]> {
  try {
    const response = await fetch(
      `${API_URL}/api/articles?filters[author][slug][$eq]=${encodeURIComponent(
        slug
      )}&sort=publishedAt:desc&${ARTICLE_POPULATE}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as StrapiCollectionResponse<StrapiArticleEntity>;
    const items = payload.data ?? [];

    return items.map((item) => {
      const attributes = getAttributes(item);
      const category = getCategory(attributes);
      const author = getAuthor(attributes);
      return {
        title: (attributes.title as string | undefined) ?? "Sans titre",
        slug:
          (attributes.slug as string | undefined) ?? `article-${item.id}`,
        excerpt:
          (attributes.excerpt as string | undefined) ??
          "Aucun resume pour le moment.",
        date: formatDate(attributes.publishedAt as string | undefined),
        category: category.name,
        categorySlug: category.slug,
        coverUrl: getMediaUrl(getCoverUrl(attributes)),
        coverAlt: getCoverAlt(attributes),
        externalCoverUrl: attributes.externalCoverUrl as string | undefined,
        tags: getTagList(attributes),
        author: author.name,
        authorSlug: author.slug,
      };
    });
  } catch {
    return [];
  }
}

export async function getOnboarding(): Promise<OnboardingData | null> {
  try {
    const response = await fetch(`${API_URL}/api/onboarding`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json()) as {
      data?: Record<string, unknown>;
    };

    if (!payload.data) return null;
    const attributes = getAttributes(payload.data);
    return {
      title: attributes.title as string | undefined,
      intro: attributes.intro as string | undefined,
      steps: attributes.steps as string | undefined,
      checklist: Array.isArray(attributes.checklist)
        ? (attributes.checklist as string[])
        : [],
    };
  } catch {
    return null;
  }
}
