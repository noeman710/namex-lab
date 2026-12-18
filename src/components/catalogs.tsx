"use client";
import { useLocale, useMessages } from "@/i18n/client";

import { ColorLayers } from "@/components/transitions/color-layers";
import { StudioSelect } from "./forms/studio-select";
import { useId, useState } from "react";
import { NavigationLink } from "@/components/transitions/transition-link";
import { ArrowUpRight, Search } from "lucide-react";
import type { ArticleCard, JobCard } from "@/data/contracts";
import { ArticleLink } from "./article-link";

function Filter({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  const t = useMessages().catalogs;

  const id = useId();
  return (
    <div className="filter-label">
      <label htmlFor={id}>{label}</label>
      <StudioSelect
        id={id}
        value={value}
        onChange={onChange}
        allLabel={
          useLocale() === "fr" ? t.all : t.all + " " + label.toLowerCase()
        }
        options={options}
      />
    </div>
  );
}

const options = (values: Iterable<string>) => [...new Set(values)];

export function InsightsCatalog({ articles }: { articles: ArticleCard[] }) {
  const t = useMessages().catalogs;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const query = search.trim().toLowerCase();
  const visible = articles.filter(
    (article) =>
      (!category || article.category === category) &&
      [article.title, article.summary, article.category].some((value) =>
        value.toLowerCase().includes(query),
      ),
  );
  return (
    <>
      <div className="filters">
        <label className="filter-label">
          {t.searchInsights}
          <span className="search-field">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder={t.searchArticles}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </span>
        </label>
        <Filter
          label={t.categories}
          value={category}
          onChange={setCategory}
          options={options(articles.map((item) => item.category))}
        />
        <p role="status" className="meta">
          {visible.length} {visible.length === 1 ? t.article : t.articles}
        </p>
      </div>
      {visible.length ? (
        <div className="article-grid">
          {visible.map((article) => (
            <ArticleLink key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>{t.noArticlesMatchYourSearch}</p>
          <button
            className="action action-secondary"
            onClick={() => {
              setSearch("");
              setCategory("");
            }}
          >
            <ColorLayers />
            {t.clearSearchAndFilters}
          </button>
        </div>
      )}
    </>
  );
}

export function JobsCatalog({ jobs }: { jobs: JobCard[] }) {
  const t = useMessages().catalogs;

  const [department, setDepartment] = useState("");
  const [mode, setMode] = useState("");
  const visible = jobs.filter(
    (job) =>
      (!department || job.department === department) &&
      (!mode || job.mode === mode),
  );
  return (
    <>
      <div className="filters">
        <Filter
          label={t.departments}
          value={department}
          onChange={setDepartment}
          options={options(jobs.map((job) => job.department))}
        />
        <Filter
          label={t.workingModes}
          value={mode}
          onChange={setMode}
          options={options(jobs.map((job) => job.mode))}
        />
        <p role="status" className="meta">
          {visible.length} {visible.length === 1 ? t.role : t.roles}
        </p>
      </div>
      {visible.length ? (
        <div className="index-list job-list">
          {visible.map((job) => (
            <NavigationLink key={job.slug} href={"/careers/" + job.slug}>
              <div>
                <h3>{job.title}</h3>
                <p className="meta meta-group">
                  <span>{job.department}</span>
                  <span>{job.mode}</span>
                  <span>{job.contract}</span>
                </p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </NavigationLink>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>
            {jobs.length
              ? t.noRolesMatchTheseFilters
              : t.thereAreNoOpenRolesRight}
          </p>
          {jobs.length > 0 && (
            <button
              className="action action-secondary"
              onClick={() => {
                setDepartment("");
                setMode("");
              }}
            >
              <ColorLayers />
              {t.clearFilters}
            </button>
          )}
        </div>
      )}
    </>
  );
}
