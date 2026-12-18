"use client";
import { useMessages } from "@/i18n/client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Plus, Search, X } from "lucide-react";
import { NavigationLink } from "@/components/transitions/transition-link";
import "./site-directory.css";

type Group = {
  title: string;
  links: readonly { href: string; label: string; image?: string }[];
};

const marks = [
  { color: "#c3a2ff", count: 8, path: "M0 0C-25-32 25-32 0 0" },
  { color: "#85dbff", count: 12, path: "M-3-25H3V-6H-3Z" },
  { color: "#ff885e", count: 4, path: "M0 0V-23H23Q23 0 0 0" },
  { color: "#deff86", count: 6, path: "M0-27 7-8 0 0-7-8Z" },
  {
    color: "#ff91c6",
    count: 5,
    path: "M0-26A10 10 0 1 1 0-6A10 10 0 1 1 0-26",
  },
  { color: "#ffd354", count: 3, path: "M-21-13H21L10 0H-10Z" },
];

function Mark({ index }: { index: number }) {
  const { color, count, path } = marks[index % marks.length];
  return (
    <svg className="map-mark" viewBox="-32 -32 64 64" fill={color} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={path} transform={`rotate(${(360 * i) / count})`} />
      ))}
    </svg>
  );
}

export function SiteDirectory({ groups }: { groups: readonly Group[] }) {
  const t = useMessages().sitemapSiteDirectory;

  const input = useRef<HTMLInputElement>(null);
  const directory = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState([groups[0].title]);
  const [collapsedResults, setCollapsedResults] = useState<string[]>([]);
  const term = query.trim().toLowerCase();
  const sections = groups
    .map(({ title, links }, index) => ({
      title,
      index,
      links: links.filter(({ label, href }) =>
        `${title} ${label} ${href}`.toLowerCase().includes(term),
      ),
    }))
    .filter(({ links }) => links.length);
  const total = sections.reduce((sum, group) => sum + group.links.length, 0);
  const titles = sections.map(({ title }) => title);
  const open = term
    ? titles.filter((t) => !collapsedResults.includes(t))
    : expanded;
  const allOpen = open.length === titles.length;

  function changeOpen(next: string[]) {
    if (term)
      setCollapsedResults(titles.filter((title) => !next.includes(title)));
    else setExpanded(next);
  }

  function search(value: string) {
    if (
      directory.current &&
      directory.current.getBoundingClientRect().top < 0
    ) {
      directory.current.scrollIntoView({ block: "start", behavior: "instant" });
    }
    setQuery(value);
    setCollapsedResults([]);
  }

  function clear() {
    search("");
    input.current?.focus();
  }

  return (
    <div
      id="directory"
      className="site-map shell"
      data-section-name={t.directory}
    >
      <div className="map-tools">
        <div className="map-search" role="search">
          <Search size={22} aria-hidden />
          <input
            ref={input}
            type="text"
            inputMode="search"
            aria-label={t.searchSiteMap}
            placeholder={t.searchPagesAndProjects}
            value={query}
            onChange={(event) => search(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") clear();
            }}
          />
          {query && (
            <button onClick={clear} aria-label={t.clearSearch}>
              <X size={20} />
            </button>
          )}
        </div>
        <div className="map-status">
          <span role="status">
            {total} {total === 1 ? t.page : t.pages}
          </span>
          {total > 0 && (
            <button onClick={() => changeOpen(allOpen ? [] : titles)}>
              {allOpen ? t.collapseAll : t.expandAll}
            </button>
          )}
        </div>
      </div>
      <nav ref={directory} aria-label={t.namexlabSiteMap}>
        {sections.map(({ title, links, index }) => {
          const active = open.includes(title);
          return (
            <details key={title} open={active}>
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  changeOpen(
                    active ? open.filter((t) => t !== title) : [...open, title],
                  );
                }}
              >
                <Mark index={index} />
                <span>{title}</span>
                <small>{String(links.length).padStart(2, "0")}</small>
                <Plus className="map-toggle" strokeWidth={1.5} aria-hidden />
              </summary>
              <ul>
                {links.map(({ href, label, image }) => (
                  <li key={href}>
                    <NavigationLink href={href}>
                      {image && (
                        <Image src={image} width={64} height={44} alt="" />
                      )}
                      <span>{label}</span>
                      <ArrowUpRight size={19} aria-hidden />
                    </NavigationLink>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
        {!total && (
          <div className="map-empty">
            <p>{t.noMatchingPages}</p>
            <button onClick={clear}>{t.showAllPages}</button>
          </div>
        )}
      </nav>
    </div>
  );
}
