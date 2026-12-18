import {
  applicationSchema,
  inquirySchema,
  requestMaxBytes,
} from "@/data/form-contracts";
import { getPublication } from "@/data/publication";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const { kind } = await params;
  const destination =
    kind === "application"
      ? process.env.NAMEXLAB_APPLICATION_URL
      : kind === "inquiry"
        ? process.env.NAMEXLAB_INQUIRY_URL
        : undefined;
  if (!destination) return new Response(null, { status: 503 });
  if (Number(request.headers.get("content-length")) > requestMaxBytes)
    return new Response(null, { status: 413 });

  const invalid = () => new Response(null, { status: 400 });
  let body: FormData | string;
  if (kind === "application") {
    const form = await request.formData().catch(() => null);
    if (!form || !(form.get("cv") instanceof File)) return invalid();
    const result = applicationSchema.safeParse({
      ...Object.fromEntries(form),
      cv: form.getAll("cv"),
    });
    const slug = form.get("jobSlug");
    if (!result.success || typeof slug !== "string") return invalid();
    if (slug && !(await getPublication()).jobs.some((job) => job.slug === slug))
      return invalid();
    body = new FormData();
    const { cv, ...fields } = result.data;
    for (const [key, value] of Object.entries(fields)) body.set(key, value);
    body.set("jobSlug", slug);
    body.set("cv", cv[0]);
  } else {
    const result = inquirySchema.safeParse(
      await request.json().catch(() => null),
    );
    if (!result.success) return invalid();
    body = JSON.stringify(result.data);
  }

  try {
    const response = await fetch(destination, {
      method: "POST",
      body,
      redirect: "error",
      signal: AbortSignal.timeout(20000),
      headers:
        typeof body === "string"
          ? { "Content-Type": "application/json" }
          : undefined,
    });
    if (
      response.ok &&
      (response.status === 204 || (await response.json())?.accepted === true)
    )
      return new Response(null, { status: 204 });
  } catch {
    // Keep private form data and upstream error details out of the response.
  }
  return new Response(null, { status: 502 });
}
