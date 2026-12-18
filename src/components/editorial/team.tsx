import { getLocale, getMessages } from "@/i18n/server";
import { ColorLayers } from "@/components/transitions/color-layers";
import "./team.css";

import { team } from "@/content/team";

export async function Team() {
  const locale = await getLocale();
  const t = (await getMessages()).team;

  return (
    <section
      id="team"
      className="shell lab-roster"
      aria-labelledby="team-heading"
    >
      <h2 id="team-heading">
        {t.meetThe} <span className="script-accent">{t.team}</span>
      </h2>
      <ul>
        {team.map(([name, role]) => (
          <li key={name} className="sweep-card">
            <ColorLayers />
            <strong>{name}</strong>
            <span className="lab-role">{role[locale]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
