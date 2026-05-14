import { Download, Code2, Lightbulb, Target, Heart } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";
import { richLine } from "@/lib/richText";

const bringIcons = {
  brackets: Code2,
  lightbulb: Lightbulb,
  target: Target,
  heart: Heart,
} as const;

export function About() {
  return (
    <SectionShell id="about" glow="tr">
      <div className="pointer-events-none absolute right-6 top-6 h-32 w-32 rounded-full border border-indigo-200/50 sm:right-10 sm:top-10 dark:border-violet-500/10" />
      <div className="pointer-events-none absolute right-10 top-10 h-24 w-24 rounded-full border border-sky-200/40 dark:border-fuchsia-500/10" />

      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center text-3xl font-bold tracking-tight text-indigo-700 sm:text-4xl dark:text-violet-300">
          {site.about.title}
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {site.about.hello}
            </h3>
            <div className="mt-4 space-y-4 text-slate-600 dark:text-slate-400">
              {site.about.paragraphs.map((p, i) => (
                <p key={i}>{richLine(p)}</p>
              ))}
            </div>
            <a
              href={site.hero.resumeUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 dark:bg-violet-600 dark:hover:bg-violet-500"
            >
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </a>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              What I Bring
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {site.about.bring.map((b) => {
                const Icon =
                  bringIcons[b.icon as keyof typeof bringIcons] ?? Code2;
                return (
                  <div
                    key={b.title}
                    className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/80 p-6 text-center dark:border-white/[0.08] dark:bg-white/[0.04]"
                  >
                    <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center">
                      <div className="absolute inset-0 rounded-2xl bg-indigo-500/15 blur-xl dark:bg-violet-500/20" />
                      <Icon className="relative h-7 w-7 text-indigo-600 dark:text-violet-400" />
                    </div>
                    <h4 className="font-semibold text-indigo-800 dark:text-violet-200">
                      {b.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
