"use client";
import { useMessages } from "@/i18n/client";

import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { NavigationLink } from "@/components/transitions/transition-link";
import type { ProjectCard } from "@/data/contracts";
import { Cover } from "@/components/ui";
import { SectionProgress } from "@/components/section-progress";
import { CursorPreview } from "./cursor-preview";
import { bindProjectScroll } from "./project-scroll";
import {
  markProjectReturn,
  readWorkPosition,
  saveWorkPosition,
  takeProjectReturn,
} from "./project-history";
import { LensTitle } from "./lens-title";
import { bindProjectHover } from "./project-hover";

export function ProjectIndex({ projects }: { projects: ProjectCard[] }) {
  const t = useMessages().workProjectIndex;

  const windowRef = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const hover = useRef<ReturnType<typeof bindProjectHover> | null>(null);

  useLayoutEffect(() => {
    const node = windowRef.current;
    if (!node || !preview.current) return;
    const stored = readWorkPosition();
    const engine = bindProjectScroll(node);
    const origin = node.querySelector<HTMLAnchorElement>(
      `[data-original][data-project="${stored.selected ?? ""}"]`,
    );
    if (origin && takeProjectReturn()) {
      node.dataset.projectRestored = "";
      window.scrollTo(0, stored.offset);
      origin.focus({ preventScroll: true });
    }
    const interaction = bindProjectHover(
      node,
      preview.current,
      engine.setFocus,
    );
    hover.current = interaction;
    return () => {
      interaction.destroy();
      hover.current = null;
      engine.destroy();
    };
  }, []);

  function row(
    project: (typeof projects)[number],
    index: number,
    cycle: number,
  ) {
    return (
      <NavigationLink
        className="project-index-row"
        href={"/work/" + project.slug}
        key={cycle + project.slug}
        aria-hidden={cycle === 0 ? undefined : true}
        tabIndex={cycle === 0 ? undefined : -1}
        data-project={project.slug}
        data-section-name={project.title}
        data-original={cycle === 0 ? "" : undefined}
        data-active="false"
        onClick={(event) => {
          if (
            event.button ||
            event.metaKey ||
            event.altKey ||
            event.ctrlKey ||
            event.shiftKey
          )
            return;

          saveWorkPosition(window.scrollY, project.slug);
          markProjectReturn();
          hover.current?.leave();
        }}
      >
        <span className="index-number">
          <Cover name={project.image} />
          <span>{String(index + 1).padStart(2, "0")}</span>
        </span>
        <LensTitle id={`work-${project.slug}-${cycle}`} title={project.title} />
        <span className="index-service">{project.serviceName}</span>
        <ArrowUpRight className="index-arrow" aria-hidden="true" />
      </NavigationLink>
    );
  }

  return (
    <section className="project-index" aria-labelledby="work-title">
      <h1 id="work-title" className="sr-only" data-title>
        {t.ourWork}
      </h1>
      <div
        className="project-loop shell"
        ref={windowRef}
        data-preview-active="false"
        data-pointer-preview="false"
      >
        {[-1, 0, 1].flatMap((cycle) =>
          projects.map((project, index) => row(project, index, cycle)),
        )}
      </div>
      <CursorPreview projects={projects} preview={preview} />
      <SectionProgress loop />
    </section>
  );
}
