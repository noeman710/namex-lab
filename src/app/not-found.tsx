import { MissingNumber } from "@/components/editorial/missing-number";
import { Action } from "@/components/ui";
import "./not-found.css";

export const metadata = { title: "404 · Page not found" };

export default function NotFound() {
  return (
    <section id="missing" className="missing-page">
      <MissingNumber />
      <h1 data-title tabIndex={-1}>
        Page <span className="script-accent">not found</span>
      </h1>
      <Action href="/">Back to home</Action>
    </section>
  );
}
