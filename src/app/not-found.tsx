import { getMessages } from "@/i18n/server";
import { MissingNumber } from "@/components/editorial/missing-number";
import { Action } from "@/components/ui";
import "./not-found.css";

export async function generateMetadata() {
  const t = (await getMessages()).notFound;
  return { title: t.section404PageNotFound };
}

export default async function NotFound() {
  const t = (await getMessages()).notFound;

  return (
    <section id="missing" className="missing-page">
      <MissingNumber />
      <h1 data-title tabIndex={-1}>
        {t.page} <span className="script-accent">{t.notFound}</span>
      </h1>
      <Action href="/">{t.backToHome}</Action>
    </section>
  );
}
