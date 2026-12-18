import { ColorLayers } from "@/components/transitions/color-layers";
import "./team.css";

import { team } from "@/content/team";

export function Team() {
  return (
    <section
      id="team"
      className="shell lab-roster"
      aria-labelledby="team-heading"
    >
      <h2 id="team-heading">
        Meet The <span className="script-accent">Team</span>
      </h2>
      <ul>
        {team.map(([name, role]) => (
          <li key={name} className="sweep-card">
            <ColorLayers />
            <strong>{name}</strong>
            <span className="lab-role">{role}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
