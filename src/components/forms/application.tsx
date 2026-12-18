"use client";
import { useMessages } from "@/i18n/client";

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
import { Field, FormProgress, PrivacyNotice } from "./field";

export function Application({
  question,
  jobSlug = null,
}: {
  question: string;
  jobSlug?: string | null;
}) {
  const { formsApplication: t, formExamples } = useMessages();

  const stages = [
    { title: t.contactDetails, fields: ["name", "email"] },
    { title: t.yourWork, fields: ["cv", "portfolio"] },
    { title: t.yourAnswer, fields: ["answer"] },
  ] as const satisfies readonly {
    title: string;
    fields: readonly (keyof ApplicationFields)[];
  }[];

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
          message: t.weCouldntSubmitYourApplicationPlease,
        });
        return;
      }
      reset();
      if (!navigate("/careers/success")) router.push("/careers/success");
    })(event);
  }
  return (
    <form className="studio-form" noValidate onSubmit={submit}>
      <p className="meta">
        {t.step} {step + 1} {t.of} {stages.length}
      </p>
      <FormProgress steps={stages} current={step} />
      <h3 ref={title} tabIndex={-1}>
        {current.title}
      </h3>
      <div hidden={current.fields[0] !== "name"}>
        <Field name="name" label={t.name} error={errors.name?.message}>
          <input
            {...control("name")}
            placeholder={formExamples.name}
            maxLength={fieldLimits.name}
            autoComplete="off"
          />
        </Field>
        <Field name="email" label={t.email} error={errors.email?.message}>
          <input
            {...control("email")}
            type="email"
            placeholder={formExamples.email}
            maxLength={fieldLimits.email}
            autoComplete="off"
          />
        </Field>
      </div>
      <div hidden={current.fields[0] !== "cv"}>
        <Field
          name="cv"
          label={t.cV}
          hint={t.cvHint.replace("{size}", String(cvMaxMB))}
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
          label={t.portfolioURLOptional}
          error={errors.portfolio?.message}
        >
          <input
            {...control("portfolio")}
            type="url"
            placeholder={formExamples.portfolio}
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
            {t.back}
          </button>
        )}
        <button
          type="submit"
          className="action action-primary"
          disabled={isSubmitting}
        >
          <ColorLayers />
          {!finalStep
            ? t.continue
            : isSubmitting
              ? t.submitting
              : t.submitApplication}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      <PrivacyNotice />
    </form>
  );
}
