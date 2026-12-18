import type { ApplicationFields, InquiryAnswers } from "./form-contracts";

type ApplicationPayload = Omit<ApplicationFields, "cv"> & {
  cv: File;
  jobSlug: string | null;
};

export interface SubmissionClient {
  inquiry(answers: InquiryAnswers): Promise<void>;
  application(payload: ApplicationPayload): Promise<void>;
}

async function send(kind: "application" | "inquiry", body: FormData | string) {
  const response = await fetch("/api/submissions/" + kind, {
    method: "POST",
    body,
    redirect: "error",
    headers:
      typeof body === "string"
        ? { "Content-Type": "application/json" }
        : undefined,
  });
  if (response.status !== 204) throw new Error("Submission not confirmed");
}

export const submissions: SubmissionClient = {
  inquiry: (answers) => send("inquiry", JSON.stringify(answers)),
  application({ jobSlug, cv, ...fields }) {
    const form = new FormData();
    for (const [key, value] of Object.entries(fields)) form.set(key, value);
    form.set("jobSlug", jobSlug ?? "");
    form.set("cv", cv);
    return send("application", form);
  },
};
