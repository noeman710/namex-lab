"use client";

import type { RefObject } from "react";
import { Cover } from "@/components/ui";
import type { ProjectCard } from "@/data/contracts";

export function CursorPreview({
  projects,
  preview,
}: {
  projects: ProjectCard[];
  preview: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div ref={preview} className="cursor-preview" aria-hidden="true">
      {projects.map((item, index) => (
        <figure className="preview-item" data-preview={index} key={item.slug}>
          <Cover name={item.image} eager />
          <figcaption>{item.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}
