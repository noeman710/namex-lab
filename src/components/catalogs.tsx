"use client";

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
  const id = useId();
  return (
    <div className="filter-label">
      <label htmlFor={id}>{label}</label>
      <StudioSelect
        id={id}
        value={value}
        onChange={onChange}
        allLabel={"All " + label.toLowerCase()}
        options={options}
      />
    </div>
  );
}

const options = (values: Iterable<string>) => [...new Set(values)];

export function InsightsCatalog({ articles }: { articles: ArticleCard[] }) {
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
          Search insights
          <span className="search-field">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search articles"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </span>
        </label>
        <Filter
          label="Categories"
          value={category}
          onChange={setCategory}
          options={options(articles.map((item) => item.category))}
        />
        <p role="status" className="meta">
          {visible.length} {visible.length === 1 ? "article" : "articles"}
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
          <p>No articles match your search.</p>
          <button
            className="action action-secondary"
            onClick={() => {
              setSearch("");
              setCategory("");
            }}
          >
            <ColorLayers />
            Clear search and filters
          </button>
        </div>
      )}
    </>
  );
}

export function JobsCatalog({ jobs }: { jobs: JobCard[] }) {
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
          label="Departments"
          value={department}
          onChange={setDepartment}
          options={options(jobs.map((job) => job.department))}
        />
        <Filter
          label="Working modes"
          value={mode}
          onChange={setMode}
          options={options(jobs.map((job) => job.mode))}
        />
        <p role="status" className="meta">
          {visible.length} {visible.length === 1 ? "role" : "roles"}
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
              ? "No roles match these filters."
              : "There are no open roles right now."}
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
              Clear filters
            </button>
          )}
        </div>
      )}
    </>
  );
}
