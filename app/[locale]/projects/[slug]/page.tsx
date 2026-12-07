import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { isLocale, locales, localeHref, ogLocale, type Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { resolveLocale } from "@/lib/page";
import { SITE_NAME } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

const statusTone: Record<Project["status"], string> = {
  idea: "border-line-strong text-fg-2",
  "in-progress": "border-blue/50 bg-blue/15 text-blue-2",
  prototype: "border-line-strong bg-fill-1 text-fg-2",
  completed: "border-positive/40 bg-positive/10 text-positive",
};

function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const project = findProject(slug);
  if (!project) return {};

  const locale = rawLocale;
  const name = pick(project.name, locale);
  const description = pick(project.description, locale);
  const path = `/projects/${slug}`;
  const url = localeHref(locale, path);
  const languages = Object.fromEntries(locales.map((l) => [l, localeHref(l, path)]));
  const title = `${name} — ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: url, languages: { ...languages, "x-default": localeHref("az", path) } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const { projects: t } = dict;
  const name = pick(project.name, locale);

  return (
    <>
      <header className="pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="container-site">
          <Link
            href={localeHref(locale, "/projects")}
            className="type-small inline-flex min-h-11 items-center gap-1.5 font-semibold text-fg-2 transition-colors duration-200 ease-out hover:text-fg"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {t.back}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="type-caption rounded-full border border-line-strong px-2.5 py-0.5 text-fg-2">
              {pick(project.category, locale)}
            </span>
            <span className={`type-caption rounded-full border px-2.5 py-0.5 ${statusTone[project.status]}`}>
              {t.status[project.status]}
            </span>
          </div>

          <h1 className="type-h1 mt-5 max-w-3xl">{name}</h1>
          <p className="type-lead mt-5 max-w-2xl">{pick(project.description, locale)}</p>
        </div>
      </header>

      {project.image ? (
        <div className="container-site">
          <div className="max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt={pick(project.image.alt, locale)}
              sizes="(min-width: 768px) 42rem, 100vw"
              className="h-auto w-full"
              priority
            />
          </div>
        </div>
      ) : null}

      {project.content?.length ? (
        <section className={`pb-24 ${project.image ? "pt-10 md:pt-14" : ""}`}>
          <div className="container-site">
            <div className="max-w-2xl">
              {project.content.map((block, index) => {
                if (block.type === "heading") {
                  const text = pick(block.text, locale);
                  return block.level === 3 ? (
                    <h3 key={index} className={`type-h3 ${index === 0 ? "" : "mt-8"}`}>
                      {text}
                    </h3>
                  ) : (
                    <h2 key={index} className={`type-h2 ${index === 0 ? "" : "mt-12"}`}>
                      {text}
                    </h2>
                  );
                }
                if (block.type === "paragraph") {
                  return (
                    <p key={index} className={`type-body text-fg-2 ${index === 0 ? "" : "mt-4"}`}>
                      {pick(block.text, locale)}
                    </p>
                  );
                }
                return (
                  <ul key={index} className="mt-4 flex flex-col gap-3">
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="type-body flex gap-3 text-fg-2">
                        <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue-2" />
                        <span>{pick(item, locale)}</span>
                      </li>
                    ))}
                  </ul>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
