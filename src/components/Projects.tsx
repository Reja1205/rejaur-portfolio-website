"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, ImageIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";

type Project = (typeof site.projects)[number];

function projectShots(p: Project): readonly string[] {
  if (
    "gallery" in p &&
    Array.isArray(p.gallery) &&
    (p.gallery as readonly string[]).length > 0
  ) {
    return p.gallery as readonly string[];
  }
  return "imageSrc" in p ? [p.imageSrc] : [];
}

export function Projects() {
  const [i, setI] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const p = site.projects[i];
  const last = site.projects.length - 1;

  const shots = useMemo(() => [...projectShots(p)], [p]);
  const shotLast = shots.length - 1;
  const hasGallery = shots.length > 1;

  const goToProject = (idx: number) => {
    setI(idx);
    setShotIdx(0);
  };

  return (
    <SectionShell id="projects" glow="none">
      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center font-mono text-3xl font-bold text-indigo-700 sm:text-4xl dark:text-violet-300">
          Full-stack projects
        </h2>


        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-start">
          <div>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-inner dark:border-white/10 dark:bg-slate-950">
              {"caseStudy" in p ? (
                <div className="flex h-full flex-col justify-center gap-3 bg-teal-950 px-[8%] text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-teal-200">MUNA · Personal report book</span>
                  <span className="font-serif text-3xl sm:text-5xl">Amal Reports</span>
                  <div className="flex flex-wrap gap-2 border-t border-teal-600 pt-3 text-sm">
                    {["Daily entries", "Monthly plans", "Supervisor review"].map((item) => (
                      <span key={item} className="rounded-md bg-teal-900 px-2 py-1">{item}</span>
                    ))}
                  </div>
                </div>
              ) : (
              <Image
                src={shots[shotIdx] ?? p.imageSrc}
                alt={`${p.title} — screenshot ${shotIdx + 1} of ${shots.length}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={i === 0 && shotIdx === 0}
                unoptimized={
                  shots[shotIdx]?.includes("image.thum.io") ?? false
                }
              />
              )}
            </div>

            {hasGallery ? (
              <div className="mt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden />
                  App screenshots — {shots.length} slides
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1 pt-0.5">
                  {shots.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setShotIdx(idx)}
                      className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                        idx === shotIdx
                          ? "border-indigo-600 ring-2 ring-indigo-500/30 dark:border-violet-400 dark:ring-violet-500/25"
                          : "border-transparent opacity-70 hover:opacity-100 dark:opacity-60"
                      }`}
                      aria-label={`Show screenshot ${idx + 1}`}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        className="object-cover object-top"
                        sizes="112px"
                        unoptimized={src.includes("image.thum.io")}
                      />
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setShotIdx((v) => (v === 0 ? shotLast : v - 1))
                    }
                    className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-slate-300"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setShotIdx((v) => (v === shotLast ? 0 : v + 1))
                    }
                    className="rounded-lg border border-indigo-600 bg-indigo-600 p-1.5 text-white shadow-sm dark:border-violet-500 dark:bg-violet-600"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold text-indigo-800 sm:text-2xl dark:text-violet-200">
              {p.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {p.description}
            </p>

            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm dark:divide-white/10 dark:border-white/10">
              <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-4">
                <dt className="text-slate-500 dark:text-slate-500">Client</dt>
                <dd className="col-span-2 text-slate-800 sm:col-span-3 dark:text-slate-200">
                  {p.client}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-4">
                <dt className="text-slate-500 dark:text-slate-500">Completion</dt>
                <dd className="col-span-2 text-slate-800 sm:col-span-3 dark:text-slate-200">
                  {p.completion}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-4">
                <dt className="text-slate-500 dark:text-slate-500">Technologies</dt>
                <dd className="col-span-2 text-slate-800 sm:col-span-3 dark:text-slate-200">
                  {p.technologies}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-4">
                <dt className="text-slate-500 dark:text-slate-500">Challenges</dt>
                <dd className="col-span-2 text-slate-800 sm:col-span-3 dark:text-slate-200">
                  {p.challenges}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 py-3 sm:grid-cols-4">
                <dt className="text-slate-500 dark:text-slate-500">Category</dt>
                <dd className="col-span-2 text-slate-800 sm:col-span-3 dark:text-slate-200">
                  {p.category}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
              {"caseStudy" in p ? (
                <>
                  <a href={p.caseStudy} className="rounded-xl bg-indigo-700 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-800">Read case study</a>
                  <span className="self-center text-sm text-slate-600 dark:text-slate-300">Private source code</span>
                </>
              ) : (
                <>
              <a
                href={p.frontendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
              >
                <FaGithub className="h-4 w-4" />
                Frontend
              </a>
              <a
                href={p.backendRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
              >
                <FaGithub className="h-4 w-4" />
                Backend
              </a>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex gap-2">
            {site.projects.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to project ${idx + 1}`}
                onClick={() => goToProject(idx)}
                className={`h-2.5 rounded-full transition ${
                  idx === i
                    ? "w-8 bg-indigo-600 dark:bg-violet-400"
                    : "w-2.5 bg-slate-300 dark:bg-slate-600"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => goToProject(i === 0 ? last : i - 1)}
              className="rounded-xl border border-slate-300 bg-white p-2 text-slate-700 shadow-sm transition hover:border-indigo-300 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-violet-500/40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => goToProject(i === last ? 0 : i + 1)}
              className="rounded-xl border border-indigo-600 bg-indigo-600 p-2 text-white shadow-md transition hover:bg-indigo-700 dark:border-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
