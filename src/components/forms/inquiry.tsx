"use client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useRouteNavigation } from "@/components/transitions/route-navigation";
import { StudioSelect } from "./studio-select";
import {
  Controller,
  useForm,
  type FieldPath,
  type SubmitHandler,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import {
  fieldLimits,
  inquirySchema,
  type InquiryAnswers,
} from "@/data/form-contracts";
import { submissions } from "@/data/submissions";
import { inquiryObjectives, inquiryStages } from "@/content/objectives";
import { Field, Notice } from "./field";

const steps = [
  { title: "Project objective", fields: ["objective"] },
  { title: "Project stage", fields: ["stage"] },
  { title: "Project description", fields: ["description"] },
  { title: "Budget and timeline", fields: ["budget", "timeline"] },
  { title: "Contact information", fields: ["name", "email"] },
  { title: "Review and submit", fields: [] },
] as const satisfies readonly {
  title: string;
  fields: readonly FieldPath<InquiryAnswers>[];
}[];
const labels: Record<keyof InquiryAnswers, string> = {
  objective: "Objective",
  stage: "Stage",
  description: "Description",
  budget: "Budget",
  timeline: "Timeline",
  name: "Name",
  email: "Email",
};

export function Inquiry({
  initialObjective,
  configured,
}: {
  initialObjective?: string;
  configured: boolean;
}) {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const navigate = useRouteNavigation();
  const [reviewing, setReviewing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const {
    control: formControl,
    register,
    trigger,
    getValues,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<InquiryAnswers>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      objective: initialObjective ?? "",
      stage: "",
      description: "",
      budget: "",
      timeline: "",
      name: "",
      email: "",
    },
  });
  const current = steps[step];
  const fieldName = current.fields[0];
  const review = fieldName === undefined;
  function change(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }
  async function next() {
    if (await trigger([...current.fields], { shouldFocus: true }))
      change(reviewing ? steps.length - 1 : step + 1);
  }
  const submit: SubmitHandler<InquiryAnswers> = async (answers) => {
    try {
      await submissions.inquiry(answers);
    } catch {
      setError("root.submission", {
        message: "We couldn’t submit your inquiry. Please try again.",
      });
      return;
    }
    reset();
    if (!navigate("/contact/success")) router.push("/contact/success");
  };
  const control = (name: keyof InquiryAnswers) => ({
    id: name,
    ...register(name),
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? name + "-error" : undefined,
  });
  return (
    <form
      className="studio-form"
      noValidate
      onSubmit={(event) => {
        if (review) void handleSubmit(submit)(event);
        else {
          event.preventDefault();
          void next();
        }
      }}
    >
      <Notice configured={configured} />
      <div className="form-progress" aria-hidden="true">
        {steps.map(({ title }, index) => (
          <span key={title} data-progress={step >= index} />
        ))}
      </div>
      <p className="meta">
        Step {step + 1} of {steps.length}
      </p>
      <h3 ref={heading} tabIndex={-1}>
        {current.title}
      </h3>
      {(fieldName === "objective" || fieldName === "stage") && (
        <Controller
          key={step}
          name={fieldName}
          control={formControl}
          render={({ field, fieldState }) => (
            <Field
              name={field.name}
              label={
                fieldName === "objective"
                  ? "What are you trying to do?"
                  : "Where are you now?"
              }
              error={fieldState.error?.message}
            >
              <StudioSelect
                {...field}
                id={field.name}
                invalid={fieldState.invalid}
                placeholder={
                  fieldName === "objective"
                    ? "Choose an objective"
                    : "Choose a stage"
                }
                options={
                  field.name === "objective" ? inquiryObjectives : inquiryStages
                }
              />
            </Field>
          )}
        />
      )}
      {fieldName === "description" && (
        <Field
          name="description"
          label="Tell us about the problem"
          error={errors.description?.message}
        >
          <textarea
            {...control("description")}
            placeholder="What’s happening today, and what would you like to change?"
            rows={5}
            maxLength={fieldLimits.description}
          />
        </Field>
      )}
      {fieldName === "budget" && (
        <>
          <Field name="budget" label="Budget range (optional)">
            <input
              {...control("budget")}
              placeholder="Amount and currency, if known"
              maxLength={fieldLimits.budget}
            />
          </Field>
          <Field name="timeline" label="Preferred timeline (optional)">
            <input
              {...control("timeline")}
              placeholder="A date or time frame, if known"
              maxLength={fieldLimits.timeline}
            />
          </Field>
        </>
      )}
      {fieldName === "name" && (
        <>
          <Field name="name" label="Name" error={errors.name?.message}>
            <input
              {...control("name")}
              placeholder="Alex Morgan"
              autoComplete="off"
              maxLength={fieldLimits.name}
            />
          </Field>
          <Field name="email" label="Email" error={errors.email?.message}>
            <input
              {...control("email")}
              type="email"
              placeholder="alex@example.com"
              autoComplete="off"
              maxLength={fieldLimits.email}
            />
          </Field>
        </>
      )}
      {review && (
        <dl className="form-review">
          {steps.slice(0, -1).map(({ fields, title }, index) => (
            <div key={title}>
              <div>
                {fields.map((key) => (
                  <div key={key}>
                    <dt>{labels[key]}</dt>
                    <dd>{getValues(key) || "Not specified"}</dd>
                  </div>
                ))}
              </div>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setReviewing(true);
                  change(index);
                }}
                aria-label={"Edit " + title.toLowerCase()}
              >
                <ColorLayers />
                Edit
              </button>
            </div>
          ))}
        </dl>
      )}
      {errors.root?.submission && (
        <p className="field-error" role="alert">
          {errors.root.submission.message}
        </p>
      )}
      <div className="actions">
        {step > 0 && !reviewing && (
          <button
            type="button"
            disabled={isSubmitting}
            className="action action-secondary"
            onClick={() => change(step - 1)}
          >
            <ColorLayers />
            Back
          </button>
        )}
        {review ? (
          <button
            key="submit"
            type="submit"
            className="action action-primary"
            disabled={isSubmitting}
          >
            <ColorLayers />
            {isSubmitting ? "Submitting…" : "Submit inquiry"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        ) : (
          <button key="next" type="submit" className="action action-primary">
            <ColorLayers /> {reviewing ? "Back to review" : "Continue"}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  );
}
