import { Code2, Monitor, Users, Award } from "lucide-react";
import { site } from "@/lib/site";

const icons = {
  code: Code2,
  monitor: Monitor,
  users: Users,
  award: Award,
} as const;

export function Stats() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white px-4 py-10 shadow-lg shadow-slate-200/40 sm:px-8 dark:border-white/[0.06] dark:bg-[#0c101c] dark:shadow-none">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4] dark:opacity-[0.2]"
        style={{
          backgroundImage:
            "linear-gradient(105deg, transparent 40%, rgb(99 102 241 / 0.06) 50%, transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative z-10 grid grid-cols-2 gap-8 md:grid-cols-4">
        {site.stats.map((s) => {
          const Icon = icons[s.icon as keyof typeof icons] ?? Code2;
          return (
            <div key={s.label} className="text-center">
              <Icon className="mx-auto mb-3 h-8 w-8 text-indigo-500 dark:text-violet-400" />
              <p className="text-3xl font-bold tabular-nums text-indigo-700 sm:text-4xl dark:text-violet-300">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {s.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
