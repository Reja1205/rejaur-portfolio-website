import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  glow?: "tl" | "tr" | "none";
};

export function SectionShell({
  id,
  children,
  className = "",
  glow = "tr",
}: Props) {
  const glowEl =
    glow === "none" ? null : (
      <div
        className={
          glow === "tl"
            ? "pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-indigo-400/15 blur-3xl dark:bg-violet-600/20"
            : "pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl dark:bg-fuchsia-600/15"
        }
        aria-hidden
      />
    );

  return (
    <section
      id={id}
      className={`relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white/75 shadow-lg shadow-slate-200/40 backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.035] dark:shadow-none dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] ${className}`}
    >
      {glowEl}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
