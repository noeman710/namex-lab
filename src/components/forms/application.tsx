"use client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useRouteNavigation } from "@/components/transitions/route-navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import {
  applicationSchema,
  cvExtensions,
  cvMaxMB,
  fieldLimits,
  type ApplicationFields,
} from "@/data/form-contracts";
import { submissions } from "@/data/submissions";
import { Field, Notice } from "./field";

const stages = [
  { title: "Contact details", fields: ["name", "email"] },
  { title: "Your work", fields: ["cv", "portfolio"] },
  { title: "Your answer", fields: ["answer"] },
] as const satisfies readonly {
  title: string;
  fields: readonly (keyof ApplicationFields)[];
}[];

export function Application({
  configured,
  question,
  jobSlug = null,
}: {
  configured: boolean;
  question: string;
  jobSlug?: string | null;
}) {
  const router = useRouter();
  const navigate = useRouteNavigation();
  const [step, setStep] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const current = stages[step];
  const finalStep = step === stages.length - 1;
  function jump(next: number) {
    setStep(next);
    requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
  }
  const {
    register,
    handleSubmit,
    trigger,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFields>({ resolver: zodResolver(applicationSchema) });
  const control = (name: keyof ApplicationFields, hint?: boolean) => ({
    id: name,
    ...register(name),
    "aria-invalid": !!errors[name],
    "aria-describedby":
      [hint && name + "-hint", errors[name] && name + "-error"]
        .filter(Boolean)
        .join(" ") || undefined,
  });
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!finalStep) {
      if (await trigger([...current.fields], { shouldFocus: true }))
        jump(step + 1);
      return;
    }
    await handleSubmit(async ({ cv, ...fields }) => {
      try {
        await submissions.application({ ...fields, cv: cv[0], jobSlug });
      } catch {
        setError("root.submission", {
          message: "We couldn’t submit your application. Please try again.",
        });
        return;
      }
      reset();
      if (!navigate("/careers/success")) router.push("/careers/success");
    })(event);
  }
  return (
    <form className="studio-form" noValidate onSubmit={submit}>
      <Notice configured={configured} />
      <p className="meta">
        Step {step + 1} of {stages.length}
      </p>
      <h3 ref={title} tabIndex={-1}>
        {current.title}
      </h3>
      <div hidden={current.fields[0] !== "name"}>
        <Field name="name" label="Name" error={errors.name?.message}>
          <input
            {...control("name")}
            placeholder="Alex Morgan"
            maxLength={fieldLimits.name}
            autoComplete="off"
          />
        </Field>
        <Field name="email" label="Email" error={errors.email?.message}>
          <input
            {...control("email")}
            type="email"
            placeholder="alex@example.com"
            maxLength={fieldLimits.email}
            autoComplete="off"
          />
        </Field>
      </div>
      <div hidden={current.fields[0] !== "cv"}>
        <Field
          name="cv"
          label="CV"
          hint={`Choose a PDF, DOC or DOCX file up to ${cvMaxMB} MB.`}
          error={errors.cv?.message}
        >
          <input
            {...control("cv", true)}
            type="file"
            accept={cvExtensions.map((ext) => "." + ext).join(",")}
          />
        </Field>
        <Field
          name="portfolio"
          label="Portfolio URL (optional)"
          error={errors.portfolio?.message}
        >
          <input
            {...control("portfolio")}
            type="url"
            placeholder="https://example.com/work"
            maxLength={fieldLimits.portfolio}
          />
        </Field>
      </div>
      <div hidden={current.fields[0] !== "answer"}>
        <Field name="answer" label={question} error={errors.answer?.message}>
          <textarea
            {...control("answer")}
            maxLength={fieldLimits.answer}
            rows={4}
          />
        </Field>
      </div>
      {errors.root?.submission && (
        <p className="field-error" role="alert">
          {errors.root.submission.message}
        </p>
      )}
      <div className="actions">
        {step > 0 && (
          <button
            type="button"
            disabled={isSubmitting}
            className="action action-secondary"
            onClick={() => jump(step - 1)}
          >
            <ColorLayers />
            Back
          </button>
        )}
        <button
          type="submit"
          className="action action-primary"
          disabled={isSubmitting}
        >
          <ColorLayers />
          {!finalStep
            ? "Continue"
            : isSubmitting
              ? "Submitting…"
              : "Submit application"}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
