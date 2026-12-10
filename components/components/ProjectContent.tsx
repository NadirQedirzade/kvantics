"use client";

import { m } from "motion/react";
import type { ProjectContentBlock } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
import { pick } from "@/lib/localized";
import { springs } from "@/lib/motion";

/**
 * Renders a project's full write-up. Each heading, paragraph and list
 * fades and rises in as the reader scrolls to it, rather than appearing
 * all at once — a long page should unfold a little at a time. `once: true`
 * means it never replays on scrolling back up.
 */
export function ProjectContent({ blocks, locale }: { blocks: ProjectContentBlock[]; locale: Locale }) {
  return (
    <div className="max-w-2xl">
      {blocks.map((block, index) => {
        const spacing =
          index === 0 ? "" : block.type === "heading" ? (block.level === 3 ? "mt-8" : "mt-12") : "mt-4";
        return (
          <m.div
            key={index}
            className={spacing}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -72px 0px" }}
            transition={springs.menu}
          >
            {block.type === "heading" ? (
              block.level === 3 ? (
                <h3 className="type-h3">{pick(block.text, locale)}</h3>
              ) : (
                <h2 className="type-h2">{pick(block.text, locale)}</h2>
              )
            ) : block.type === "paragraph" ? (
              <p className="type-body text-fg-2">{pick(block.text, locale)}</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="type-body flex gap-3 text-fg-2">
                    <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue-2" />
                    <span>{pick(item, locale)}</span>
                  </li>
                ))}
              </ul>
            )}
          </m.div>
        );
      })}
    </div>
  );
}
