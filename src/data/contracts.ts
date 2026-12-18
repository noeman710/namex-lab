import { featuredServiceOrder } from "@/content/service-slots";
import { z } from "zod";

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const list = z.array(text).min(1);
const entry = { slug, title: text, summary: text };

// Accept legacy title-only feeds and richer, independently editable feature cards.
const feature = z.union([
  text.transform((title) => ({
    title,
    description: title,
    icon: "Layers" as const,
  })),
  z.object({
    title: text,
    description: text,
    icon: z
      .enum([
        "Search",
        "Sparkles",
        "Handshake",
        "House",
        "ScanLine",
        "Box",
        "MapPin",
        "PanelsTopLeft",
        "MessagesSquare",
        "Globe2",
        "FileCheck2",
        "Workflow",
        "BedDouble",
        "CalendarDays",
        "Images",
        "Layers",
      ])
      .default("Layers"),
  }),
]);
const project = z
  .object({
    ...entry,
    url: z.url({ protocol: /^https$/ }),
    service: slug,
    industry: text,
    format: text,
    headline: text,
    overview: text,
    image: slug.optional(),
    features: z.array(feature).min(1),
  })
  .transform((project) => ({
    ...project,
    image: project.image ?? project.slug,
  }));

const service = z.object({
  slug,
  name: text,
  summary: text,
  positioning: text,
  challenge: text,
  capabilities: list,
  cases: list,
  deliverables: text,
  budget: text,
  technical: text,
  faq: text,
  project: slug,
});

const article = z.object({
  ...entry,
  category: text,
  date: z.iso.date(),
  time: text,
  image: slug,
  sections: z.array(z.tuple([text, text])).min(1),
  service: slug,
});

const job = z.object({
  ...entry,
  department: text,
  location: text,
  mode: text,
  contract: text,
  duties: list,
  qualifications: list,
  question: text,
});

export const publicationSchema = z
  .object({
    services: z.array(service).min(featuredServiceOrder.length),
    projects: z.array(project).min(1),
    articles: z.array(article).min(1),
    jobs: z.array(job),
  })
  .superRefine((data, ctx) => {
    for (const [key, entries] of Object.entries(data)) {
      const slugs = entries.map(({ slug }) => slug);
      if (new Set(slugs).size !== slugs.length)
        ctx.addIssue({
          code: "custom",
          path: [key],
          message: "Duplicate slug",
        });
    }
    const serviceIds = new Set(data.services.map((item) => item.slug));
    const projectIds = new Set(data.projects.map((item) => item.slug));
    if (featuredServiceOrder.some((id) => !serviceIds.has(id)))
      ctx.addIssue({
        code: "custom",
        path: ["services"],
        message: "Missing service identifier",
      });
    for (const key of ["projects", "articles"] as const) {
      data[key].forEach((item, index) => {
        if (!serviceIds.has(item.service))
          ctx.addIssue({
            code: "custom",
            path: [key, index, "service"],
            message: "Unknown service",
          });
      });
    }
    data.services.forEach((item, index) => {
      if (!projectIds.has(item.project))
        ctx.addIssue({
          code: "custom",
          path: ["services", index, "project"],
          message: "Unknown project",
        });
    });
    data.jobs.forEach((item, index) => {
      if (["open-application", "success"].includes(item.slug))
        ctx.addIssue({
          code: "custom",
          path: ["jobs", index, "slug"],
          message: "Reserved careers route",
        });
    });
  });

export type Publication = z.infer<typeof publicationSchema>;
export type Project = Publication["projects"][number];
export type ArticleCard = Omit<
  Publication["articles"][number],
  "sections" | "service" | "date"
>;
export type JobCard = Pick<
  Publication["jobs"][number],
  "slug" | "title" | "department" | "mode" | "contract"
>;
export type ServiceCard = Pick<
  Publication["services"][number],
  "slug" | "name" | "summary"
>;
export type ProjectCard = Pick<Project, "slug" | "title" | "image"> & {
  serviceName: string;
};
