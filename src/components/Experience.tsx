"use client";

import { useState } from "react";
import { Building2, MapPin, Calendar } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";
import type { ExperienceItem } from "@/lib/site";
import { richLine } from "@/lib/richText";

export function Experience() {
  const [active, setActive] = useState<ExperienceItem>(site.experiences[0]);

  return (
    <SectionShell id="experience">
      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center text-3xl font-bold tracking-tight text-indigo-700 sm:text-4xl dark:text-violet-300">
          Experiences
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr]">
          <div>
            <p className="text-2xl font-semibold leading-snug text-slate-500 sm:text-3xl dark:text-slate-500">
              <span className="text-slate-900 dark:text-white">6</span> years of{" "}
              <span className="text-indigo-600 dark:text-violet-300">passion</span>{" "}
              for programming techniques
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {site.experiences.map((ex) => {
                const selected = ex.id === active.id;
                return (
                  <li key={ex.id}>
                    <button
                      type="button"
                      onClick={() => setActive(ex)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-indigo-400 bg-indigo-50/90 shadow-md dark:border-violet-500/50 dark:bg-violet-950/40 dark:shadow-[0_0_24px_rgba(139,92,246,0.12)]"
                          : "border-transparent bg-slate-50/80 hover:border-slate-200 dark:bg-white/[0.04] dark:hover:border-white/10"
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 font-mono text-sm font-bold text-indigo-800 dark:bg-violet-900/60 dark:text-violet-200">
                        {ex.logoLetter}
                      </span>
                      <span>
                        <span className="block font-medium text-slate-900 dark:text-white">
                          {ex.company}{" "}
                          <span className="font-normal text-slate-500 dark:text-slate-500">
                            ({ex.type})
                          </span>
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-500">
                          {ex.rangeLabel}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 sm:p-8 dark:border-white/[0.06] dark:bg-white/[0.03]">
            <h3 className="text-2xl font-bold text-indigo-800 dark:text-violet-200">
              {active.role}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-indigo-500 dark:text-violet-400" />
                {active.company}
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-indigo-500 dark:text-violet-400" />
                {active.location}
              </li>
              <li className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-indigo-500 dark:text-violet-400" />
                {active.rangeLabel} · {active.duration}
              </li>
              <li className="text-slate-500">{active.type}</li>
            </ul>

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-wide text-indigo-700 dark:text-violet-300">
              Key responsibilities
            </h4>
            <ul className="mt-3 space-y-2 text-slate-700 dark:text-slate-300">
              {active.responsibilities.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 dark:bg-violet-400" />
                  <span>{richLine(r)}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-wide text-indigo-700 dark:text-violet-300">
              Technologies
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {active.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-indigo-200/90 bg-white px-3 py-1 text-xs font-medium text-indigo-800 dark:border-violet-500/30 dark:bg-violet-950/40 dark:text-violet-100"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
