"use client";
import { useMessages } from "@/i18n/client";
import { cvMaxMB } from "@/data/form-contracts";
import type { ReactNode } from "react";
import { NavigationLink } from "@/components/transitions/transition-link";

export function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  const { validation, formsApplication } = useMessages();
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      {hint && (
        <p id={name + "-hint"} className="field-hint">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={name + "-error"} className="field-error" role="alert">
          {validation[error as keyof typeof validation] ??
            (name === "cv"
              ? formsApplication.cvInvalid.replace("{size}", String(cvMaxMB))
              : error)}
        </p>
      )}
    </div>
  );
}

export function PrivacyNotice() {
  const t = useMessages().formsField;

  return (
    <p className="form-notice">
      {t.forDetailsOnHowWeUse}{" "}
      <NavigationLink href="/privacy">{t.readOurPrivacyPolicy}</NavigationLink>.
    </p>
  );
}

export function FormProgress({
  steps,
  current,
}: {
  steps: readonly { title: string }[];
  current: number;
}) {
  return (
    <div className="form-progress" aria-hidden="true">
      {steps.map(({ title }, index) => (
        <span key={title} data-progress={current >= index} />
      ))}
    </div>
  );
}
