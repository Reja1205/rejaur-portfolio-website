import { GraduationCap, Award, BookOpen, ExternalLink } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";

const certCtaClassName =
  "mt-3 inline-flex w-fit items-center gap-2 rounded-2xl bg-indigo-600 px-4 py-2 font-mono text-xs font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 dark:bg-violet-600 dark:shadow-violet-600/30 dark:hover:bg-violet-500";

const externalCredentialClassName =
  "mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-slate-900 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm transition hover:bg-slate-50 dark:border-slate-200/90 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900";

type TimelineEntry = {
  range: string;
  org: string;
  detail: string;
  meta?: string;
  /** Public path (e.g. `/file.jpg`) or absolute URL; omit or "" to hide the button. */
  certificateUrl?: string;
  certificateLabel?: string;
};

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ul className="relative space-y-6">
      <span
        className="absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-indigo-300 via-sky-300 to-indigo-200 dark:from-violet-600/60 dark:via-fuchsia-600/40 dark:to-violet-800/30"
        aria-hidden
      />
      {entries.map((e, i) => (
        <li key={`${i}-${e.range}-${e.org}`} className="relative pl-10">
          <span
            className="absolute left-4 top-[0.55rem] z-[1] h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-white bg-indigo-500 shadow-sm dark:border-[#0c101c] dark:bg-violet-400"
            aria-hidden
          />
          <p className="font-mono text-sm font-medium text-indigo-700 dark:text-violet-300">
            {e.range}
          </p>
          <p className="font-medium text-slate-900 dark:text-white">{e.org}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{e.detail}</p>
          {e.meta ? (
            <p className="text-xs text-slate-500 dark:text-slate-500">{e.meta}</p>
          ) : null}
          {e.certificateUrl ? (
            /^https?:\/\//i.test(e.certificateUrl) ? (
              <a
                href={e.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={externalCredentialClassName}
              >
                {e.certificateLabel ?? "Show credential"}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
              </a>
            ) : (
              <a
                href={e.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={certCtaClassName}
              >
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {e.certificateLabel ?? "View certificate"}
              </a>
            )
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function Education() {
  return (
    <SectionShell id="education">
      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center text-3xl font-bold tracking-tight text-indigo-700 sm:text-4xl dark:text-violet-300">
          Education & Learning
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/[0.06] dark:bg-white/[0.03]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-400/15 blur-3xl dark:bg-violet-600/15" />
            <div className="mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
              <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-violet-400" />
              <span className="font-semibold">Formal Education</span>
            </div>
            <Timeline entries={[...site.education.formal]} />
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 dark:border-white/[0.06] dark:bg-white/[0.03]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/15 blur-3xl dark:bg-fuchsia-600/10" />
            <div className="mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
              <Award className="h-5 w-5 text-indigo-600 dark:text-violet-400" />
              <span className="font-semibold">Self-Learning & Development</span>
            </div>
            <Timeline entries={[...site.education.self]} />
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-indigo-200/80 bg-indigo-50/30 p-6 text-center dark:border-violet-500/20 dark:bg-violet-950/20">
          <div className="mb-4 flex items-center justify-center gap-2 text-slate-900 dark:text-white">
            <BookOpen className="h-5 w-5 text-indigo-600 dark:text-violet-400" />
            <span className="font-semibold">Continuous Learning</span>
          </div>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            {site.education.continuous}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}
