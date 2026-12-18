import { getMessages } from "@/i18n/server";
import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import type { Publication } from "@/data/contracts";
import { NavigationLink } from "../transitions/transition-link";
import { Action } from "../ui";
import "./careers-preview.css";

function RoleMark({ index }: { index: number }) {
  const rounded = index % 2 === 1;
  return (
    <svg className="role-mark" viewBox="-50 -50 100 100" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={rounded ? -8 : -5}
          y="-46"
          width={rounded ? 16 : 10}
          height={rounded ? 34 : 27}
          rx={rounded ? 8 : 1}
          transform={`rotate(${i * 30}) skewX(${rounded ? 0 : -15})`}
        />
      ))}
    </svg>
  );
}

export async function CareersPreview({ jobs }: { jobs: Publication["jobs"] }) {
  const t = (await getMessages()).careersPreview;

  return (
    <section
      id="careers"
      className="careers-preview shell section"
      aria-labelledby="careers-heading"
    >
      <div className="careers-banner">
        <Image src="/images/portfolio/careers.webp" fill unoptimized alt="" />
        <div>
          <h2 id="careers-heading">
            {t.buildWith} <span className="script-accent">{t.us}</span>
          </h2>
          <p>{t.seeHowDesignersAndEngineersWork}</p>
        </div>
        <Action href="/careers" kind="text">
          {t.exploreCareers}
        </Action>
      </div>
      {jobs.length ? (
        <>
          <h3>
            {t.openRoles} <span>({jobs.length})</span>
          </h3>
          <ul className="careers-roles">
            {jobs.map(({ slug, title, location, mode, contract }, index) => (
              <li key={slug}>
                <NavigationLink href={`/careers/${slug}`}>
                  <RoleMark index={index} />
                  <div>
                    <h4>{title}</h4>
                    <div className="role-details">
                      <span>
                        <MapPin size={16} aria-hidden />
                        {location} ({mode})
                      </span>
                      <span>
                        <BriefcaseBusiness size={16} aria-hidden />
                        {contract}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="role-arrow" aria-hidden />
                </NavigationLink>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="careers-empty">{t.thereAreNoOpenRolesRight}</p>
      )}
    </section>
  );
}
