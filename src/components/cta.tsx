import { getMessages } from "@/i18n/server";
import { CtaTunnel } from "./editorial/cta-tunnel";
import { Action, DisplayTitle } from "./ui";
export async function CTA({
  title,
  href = "/contact",
}: {
  title?: string;
  href?: string;
}) {
  const t = (await getMessages()).cta;

  const text = t.tellUsWhatYouWantTo;
  const label = t.startAProject;
  return (
    <section id="start" className="cta">
      <CtaTunnel />
      <div className="shell cta-inner">
        <h2 tabIndex={-1}>
          <DisplayTitle title={title ?? t.whatAreWeBuilding} />
        </h2>
        <div>
          <p>{text}</p>
          <Action href={href}>{label}</Action>
        </div>
      </div>
    </section>
  );
}
