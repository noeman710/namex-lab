"use client";
import { useMessages } from "@/i18n/client";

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
import { Field, FormProgress, PrivacyNotice } from "./field";

export function Inquiry({ initialObjective }: { initialObjective?: string }) {
  const { formsInquiry: t, choices, formExamples } = useMessages();
  const formatOption = (value: string) =>
    choices[value as keyof typeof choices] ?? value;

  const steps = [
    { title: t.projectObjective, fields: ["objective"] },
    { title: t.projectStage, fields: ["stage"] },
    { title: t.projectDescription, fields: ["description"] },
    { title: t.budgetAndTimeline, fields: ["budget", "timeline"] },
    { title: t.contactInformation, fields: ["name", "email"] },
    { title: t.reviewAndSubmit, fields: [] },
  ] as const satisfies readonly {
    title: string;
    fields: readonly FieldPath<InquiryAnswers>[];
  }[];
  const labels: Record<keyof InquiryAnswers, string> = {
    objective: t.objective,
    stage: t.stage,
    description: t.description,
    budget: t.budget,
    timeline: t.timeline,
    name: t.name,
    email: t.email,
  };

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
        message: t.weCouldntSubmitYourInquiryPlease,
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
      <p className="meta">
        {t.step} {step + 1} {t.of} {steps.length}
      </p>
      <FormProgress steps={steps} current={step} />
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
                  ? t.whatAreYouTryingToDo
                  : t.whereAreYouNow
              }
              error={fieldState.error?.message}
            >
              <StudioSelect
                {...field}
                id={field.name}
                invalid={fieldState.invalid}
                placeholder={
                  fieldName === "objective"
                    ? t.chooseAnObjective
                    : t.chooseAStage
                }
                formatOption={formatOption}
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
          label={t.tellUsAboutTheProblem}
          error={errors.description?.message}
        >
          <textarea
            {...control("description")}
            placeholder={t.whatsHappeningTodayAndWhatWould}
            rows={5}
            maxLength={fieldLimits.description}
          />
        </Field>
      )}
      {fieldName === "budget" && (
        <>
          <Field name="budget" label={t.budgetRangeOptional}>
            <input
              {...control("budget")}
              placeholder={t.amountAndCurrencyIfKnown}
              maxLength={fieldLimits.budget}
            />
          </Field>
          <Field name="timeline" label={t.preferredTimelineOptional}>
            <input
              {...control("timeline")}
              placeholder={t.aDateOrTimeFrameIf}
              maxLength={fieldLimits.timeline}
            />
          </Field>
        </>
      )}
      {fieldName === "name" && (
        <>
          <Field name="name" label={t.name} error={errors.name?.message}>
            <input
              {...control("name")}
              placeholder={formExamples.name}
              autoComplete="off"
              maxLength={fieldLimits.name}
            />
          </Field>
          <Field name="email" label={t.email} error={errors.email?.message}>
            <input
              {...control("email")}
              type="email"
              placeholder={formExamples.email}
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
                    <dd>
                      {(key === "objective" || key === "stage"
                        ? formatOption(getValues(key))
                        : getValues(key)) || t.notSpecified}
                    </dd>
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
                aria-label={t.edit + " " + title.toLowerCase()}
              >
                <ColorLayers />
                {t.edit}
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
            {t.back}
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
            {isSubmitting ? t.submitting : t.submitInquiry}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        ) : (
          <button key="next" type="submit" className="action action-primary">
            <ColorLayers /> {reviewing ? t.backToReview : t.continue}
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        )}
      </div>
      <PrivacyNotice />
    </form>
  );
}
