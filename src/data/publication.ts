import "server-only";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/shared";
import { cache } from "react";
import { featuredServiceOrder } from "@/content/service-slots";
import { publicationSchema } from "./contracts";

async function readPublication(locale: Locale): Promise<unknown> {
  const endpoint = process.env.NAMEXLAB_PUBLICATION_URL;
  if (!endpoint) {
    const [{ articles }, { jobs }, { projects }, { services }] =
      locale === "fr"
        ? await Promise.all([
            import("@/content/fr/articles"),
            import("@/content/fr/jobs"),
            import("@/content/fr/projects"),
            import("@/content/fr/services"),
          ])
        : await Promise.all([
            import("@/content/articles"),
            import("@/content/jobs"),
            import("@/content/projects"),
            import("@/content/services"),
          ]);
    return { articles, jobs, projects, services };
  }

  const response = await fetch(endpoint, {
    headers: { Accept: "application/json", "Accept-Language": locale },
    redirect: "error",
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 300, tags: ["publication"] },
  });
  if (!response.ok)
    throw new Error(`Publication request failed (${response.status})`);
  return response.json();
}

// One consistent set of published records for metadata, pages and navigation.
export async function getPublication() {
  return loadPublication(await getLocale());
}
export const loadPublication = cache(async (locale: Locale) => {
  const result = publicationSchema.safeParse(await readPublication(locale));
  if (!result.success) {
    const paths = result.error.issues.map((issue) => issue.path.join("."));
    throw new Error(`Invalid publication fields: ${paths.join(", ")}`);
  }
  const data = result.data;
  const serviceCards = data.services.map(({ slug, name, summary }) => ({
    slug,
    name,
    summary,
  }));
  // Keep the illustrated slots stable while allowing additional directory entries.
  const featuredServices = featuredServiceOrder.map((slug) =>
    serviceCards.find((item) => item.slug === slug)!,
  );
  const serviceNames = new Map(
    serviceCards.map((item) => [item.slug, item.name]),
  );
  return { ...data, serviceCards, featuredServices, serviceNames };
});

export async function staticSlugs(
  key: "jobs" | "services" | "articles" | "projects",
) {
  return (await loadPublication("en"))[key].map(({ slug }) => ({ slug }));
}
