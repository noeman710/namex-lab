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
          {error}
        </p>
      )}
    </div>
  );
}

export function Notice({ configured }: { configured: boolean }) {
  return (
    <p className="form-notice">
      {!configured && (
        <>
          Online submissions are currently unavailable.{" "}
          <NavigationLink href="/contact#direct">
            Contact the studio
          </NavigationLink>
          .
          <br />
        </>
      )}
      For details on how we use your information,{" "}
      <NavigationLink href="/privacy">read our privacy policy</NavigationLink>.
    </p>
  );
}
