import {
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiGit,
  SiFirebase,
  SiMongodb,
  SiExpress,
} from "react-icons/si";
import { Code2, Server, Database, Wrench, Globe } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";

const gridIcons = [
  SiJavascript,
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiTailwindcss,
  SiGit,
  SiFirebase,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiGit,
];

const catIcons = {
  brackets: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
  globe: Globe,
} as const;

export function Skills() {
  return (
    <SectionShell id="skills" glow="tl">
      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center text-3xl font-bold tracking-tight text-indigo-700 sm:text-4xl dark:text-violet-300">
          My Skills
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
            {gridIcons.map((Icon, i) => (
              <div
                key={i}
                className="flex aspect-square items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-2xl text-indigo-600 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-300 dark:hover:border-violet-500/30"
              >
                <Icon aria-hidden />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {site.skillCategories.map((c) => {
              const Icon =
                catIcons[c.icon as keyof typeof catIcons] ?? Code2;
              return (
                <div
                  key={c.title}
                  className="flex gap-4 rounded-2xl border border-slate-200/90 bg-slate-50/60 p-4 sm:p-5 dark:border-white/[0.06] dark:bg-white/[0.03]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-violet-500/30 dark:bg-violet-950/50 dark:text-violet-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-indigo-800 dark:text-violet-200">
                      {c.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs leading-relaxed tracking-wide text-slate-600 sm:text-sm dark:text-slate-400">
                      {c.items}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
