import { getMessages } from "@/i18n/server";
import { getPublication } from "@/data/publication";
import type { Metadata } from "next";
import { ProjectIndex } from "@/components/work/project-index";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).workPage;
  return { title: t.work };
}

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
