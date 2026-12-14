"use client";

import { useState } from "react";
import { extraProject, featured, moreProjects, projectKinds, projects, type Project, type ProjectKind } from "@/data";

const ALL: Project[] = [...projects, ...moreProjects, extraProject];
type Filter = ProjectKind | "all";

function Featured() {
  return (
    <article className="glow relative overflow-hidden rounded-2xl bg-panel">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative grid gap-10 p-7 md:p-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="font-mono text-[13px] text-data">featured, built December 2026</p>
          <h3 className="wider mt-3 text-3xl font-extrabold leading-[1.1] md:text-[2.6rem]">
            <a href={featured.link} className="hover:text-volt">
              {featured.name}
            </a>
          </h3>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-mute">{featured.summary}</p>
          <ul className="mt-6 space-y-3">
            {featured.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-[16px] leading-relaxed">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mute">{featured.stack.join(", ")}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={featured.link} className="rounded-full bg-volt px-6 py-3 font-semibold text-night hover:bg-snow">
              Read the code and the demo
            </a>
            <span className="text-sm text-mute">{featured.note}</span>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-xl border border-line bg-line">
          {featured.stats.map((st) => (
            <div key={st.label} className="bg-panel-up p-4 sm:p-5 md:p-6">
              <dt className="sr-only">{st.label}</dt>
              <dd>
                <span className="wider block text-[1.45rem] font-extrabold leading-none text-snow sm:text-[2rem] md:text-[2.4rem]">{st.value}</span>
                <span className="mt-2 block text-sm leading-snug text-mute">{st.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <article className="step-in flex flex-col rounded-2xl border border-line bg-panel p-7 transition-colors hover:border-volt/60">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="wide text-2xl font-bold">
          {p.link ? (
            <a href={p.link} className="hover:text-volt">
              {p.name}
            </a>
          ) : (
            p.name
          )}
        </h3>
        {p.status && <span className="shrink-0 rounded-full bg-volt-soft px-3 py-1 text-sm font-semibold text-volt">{p.status}</span>}
      </div>
      <p className="mt-1 font-mono text-[12.5px] text-data">{projectKinds[p.kind]}</p>
      <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.summary}</p>
      <p className="mt-4 border-l-4 border-data pl-4 text-[16px] font-semibold leading-snug">{p.proof}</p>
      {p.deploy && (
        <p className="mt-4 text-[15px] leading-snug">
          <span className="font-semibold text-volt">Runs on: </span>
          <span className="text-mute">{p.deploy}</span>
        </p>
      )}
      <p className="mt-4 text-sm text-mute">{p.stack.join(", ")}</p>
      <div className="mt-auto pt-4">
        {p.link ? (
          <a href={p.link} className="font-semibold text-volt underline underline-offset-4 hover:text-snow">
            Read the code on GitHub
          </a>
        ) : (
          <p className="font-semibold text-mute">Private repo, demo on request</p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? ALL : ALL.filter((p) => p.kind === filter);
  const options: [Filter, string][] = [["all", "Everything"], ...(Object.entries(projectKinds) as [ProjectKind, string][])];

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <p className="text-sm font-semibold text-data">Projects</p>
          <h2 id="projects-title" className="wider mt-2 text-4xl font-extrabold leading-[1.12] md:text-[3.2rem] md:leading-[1.12]">
            Things I built to find out.
          </h2>
        </div>
        <p className="text-mute md:text-right">
          Agents, ML, data pipelines and systems code I build on my own time, each with the number that shows it works.
        </p>
      </div>

      <div className="mt-12">
        <Featured />
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Show projects by kind">
          {options.map(([key, label]) => {
            const n = key === "all" ? ALL.length : ALL.filter((p) => p.kind === key).length;
            const on = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                aria-pressed={on}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  on ? "bg-volt text-night" : "border border-line bg-panel text-mute hover:border-volt hover:text-snow"
                }`}
              >
                {label} <span className={on ? "text-night/70" : "text-mute"}>{n}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-mute" aria-live="polite">
          Showing {shown.length} of {ALL.length}
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <Card key={filter + p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
