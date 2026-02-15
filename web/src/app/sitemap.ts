import type { MetadataRoute } from "next";

type CollectionResponse<T> = { data?: T[] };

type SlugEntity = {
  id: number;
  attributes?: {
    slug?: string;
  };
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337";

const fetchSlugs = async (path: string) => {
  try {
    const response = await fetch(`${apiUrl}${path}`, { cache: "no-store" });
    if (!response.ok) return [];
    const payload = (await response.json()) as CollectionResponse<SlugEntity>;
    return (
      payload.data
        ?.map((item) => item.attributes?.slug)
        .filter((slug): slug is string => Boolean(slug)) ?? []
    );
  } catch {
    return [];
  }
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articleSlugs, categorySlugs, tagSlugs, authorSlugs] =
    await Promise.all([
      fetchSlugs("/api/articles"),
      fetchSlugs("/api/categories"),
      fetchSlugs("/api/tags"),
      fetchSlugs("/api/authors"),
    ]);

  const now = new Date();
  const basePages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now },
    { url: `${siteUrl}/articles`, lastModified: now },
    { url: `${siteUrl}/categories`, lastModified: now },
    { url: `${siteUrl}/tags`, lastModified: now },
    { url: `${siteUrl}/authors`, lastModified: now },
  ];

  const articlePages = articleSlugs.map((slug) => ({
    url: `${siteUrl}/articles/${slug}`,
    lastModified: now,
  }));

  const categoryPages = categorySlugs.map((slug) => ({
    url: `${siteUrl}/categories/${slug}`,
    lastModified: now,
  }));

  const tagPages = tagSlugs.map((slug) => ({
    url: `${siteUrl}/tags/${slug}`,
    lastModified: now,
  }));

  const authorPages = authorSlugs.map((slug) => ({
    url: `${siteUrl}/authors/${slug}`,
    lastModified: now,
  }));

  return [
    ...basePages,
    ...articlePages,
    ...categoryPages,
    ...tagPages,
    ...authorPages,
  ];
}
