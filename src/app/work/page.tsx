import { getPublication } from "@/data/publication";
import type { Metadata } from "next";
import { ProjectIndex } from "@/components/work/project-index";

export const metadata: Metadata = { title: "Work" };

export default async function WorkPage() {
  const { projects, serviceNames } = await getPublication();
  return (
    <ProjectIndex
      projects={projects.map(({ slug, title, service, image }) => ({
        image,
        slug,
        title,
        serviceName: serviceNames.get(service) ?? "",
      }))}
    />
  );
}
