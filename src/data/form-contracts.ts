import { z } from "zod";

export const fieldLimits = {
  name: 100,
  email: 240,
  description: 2400,
  budget: 100,
  timeline: 100,
  portfolio: 400,
  answer: 2000,
} as const;
export const cvExtensions = ["pdf", "doc", "docx"];
export const cvMaxMB = 5;
export const cvMaxBytes = cvMaxMB * 1024 ** 2;
export const requestMaxBytes = cvMaxBytes + 1024 ** 2;
const required = (name: string) => z.string().trim().min(1, name);
const name = required("Enter a name.").max(fieldLimits.name);
const email = z
  .string()
  .trim()
  .email("Enter a valid email address.")
  .max(fieldLimits.email);
export const inquirySchema = z.object({
  objective: required("Choose a project objective."),
  stage: required("Choose a project stage."),
  description: z
    .string()
    .trim()
    .min(12, "Describe the project in at least 12 characters.")
    .max(fieldLimits.description),
  budget: z.string().max(fieldLimits.budget),
  timeline: z.string().max(fieldLimits.timeline),
  name,
  email,
});
export type InquiryAnswers = z.infer<typeof inquirySchema>;

export const applicationSchema = z.object({
  name,
  email,
  portfolio: z
    .string()
    .trim()
    .max(fieldLimits.portfolio)
    .refine(
      (value) => !value || /^https?:\/\/[^\s]+$/i.test(value),
      "Enter a full http or https URL.",
    ),
  answer: z
    .string()
    .trim()
    .min(12, "Enter at least 12 characters.")
    .max(fieldLimits.answer),
  cv: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Select a CV.")
    .refine((files) => {
      const file = files?.[0];
      return (
        !file ||
        (file.size > 0 &&
          file.size <= cvMaxBytes &&
          cvExtensions.some((ext) =>
            file.name.toLowerCase().endsWith("." + ext),
          ))
      );
    }, `Choose a nonempty PDF, DOC or DOCX file up to ${cvMaxMB} MB.`),
});
export type ApplicationFields = z.infer<typeof applicationSchema>;
