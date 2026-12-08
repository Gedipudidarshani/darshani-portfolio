"use client";

import { useState } from "react";
import { ArrowUpRight, Award } from "lucide-react";
import { PROJECT_DOMAINS, projects, type ProjectDomain } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

type Filter = "All" | ProjectDomain;
const FILTERS: Filter[] = ["All", ...PROJECT_DOMAINS];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.domain === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <SectionHeading index="02" title="Featured Projects" id="projects-title" />

      <div role="group" aria-label="Filter projects by domain" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.domain === f).length;
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line text-muted hover:text-fg"
              }`}
            >
              {f} <span aria-hidden>({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-4 md:grid-cols-2" aria-live="polite">
        {visible.map((p) => (
          <li key={p.id}>
            <article className="flex h-full flex-col rounded-lg border border-line bg-surface p-6">
              <p className="inline-flex w-fit items-center gap-1.5 rounded border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-accent-2">
                <Award size={12} aria-hidden />
                {p.badge}
              </p>
              <h3 className="mt-4 text-xl font-semibold leading-snug">
                {p.title} <span className="font-normal text-muted">— {p.subtitle}</span>
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">{p.domain}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.summary}</p>

              <ul className="mt-4 flex flex-col gap-1.5" aria-label="Key metrics">
                {p.metrics.map((m) => (
                  <li key={m} className="flex gap-2 font-mono text-xs text-fg">
                    <span aria-hidden className="text-accent">
                      ▸
                    </span>
                    {m}
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-medium text-accent hover:underline"
              >
                View repository
                <span className="sr-only"> for {p.title}</span>
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
