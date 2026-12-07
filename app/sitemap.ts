import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { locales, localeHref } from "@/lib/i18n";
import { PAGE_PATHS } from "@/lib/metadata";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  // Sitemaps need absolute URLs; without a known site URL there is nothing valid to list.
  if (!base) return [];
  const paths = [...Object.values(PAGE_PATHS), ...projects.map((project) => `/projects/${project.slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: new URL(localeHref(locale, path), base).toString(),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, new URL(localeHref(l, path), base).toString()])),
      },
    })),
  );
}
