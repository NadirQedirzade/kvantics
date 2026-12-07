import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { LogoMark } from "@/components/Logo";
import { localeHref, type Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import type { Dictionary } from "@/lib/translations";

/** Project card: photo, name, a short teaser, and a link through to the
 *  project's own page. Deliberately minimal — status, technologies and
 *  external links live on that page, not crowded onto the card. */
export function ProjectCard({
  project,
  locale,
  dict,
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary["projects"];
}) {
  const name = pick(project.name, locale);
  return (
    <Link
      href={localeHref(locale, `/projects/${project.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,background-color] duration-200 ease-out hover:border-line-strong hover:bg-elevated/60"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-elevated">
        {project.image ? (
          <Image
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={pick(project.image.alt, locale)}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-surface" aria-hidden="true">
            <LogoMark className="size-9 opacity-[0.14] grayscale" />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="type-h3">{name}</h3>
        <p className="type-body mt-2 flex-1 text-fg-2">{pick(project.description, locale)}</p>
        <span className="type-small mt-5 inline-flex items-center gap-1.5 font-semibold text-blue-2 group-hover:text-fg">
          {dict.readMore}
          <ArrowRight className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
