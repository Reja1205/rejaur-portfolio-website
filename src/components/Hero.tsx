import Image from "next/image";
import { Award, Download } from "lucide-react";
import {
  SiNodedotjs,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
} from "react-icons/si";
import { site } from "@/lib/site";

const stack = [
  SiNodedotjs,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
];

const heroCtaClassName =
  "inline-flex w-fit items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 font-mono text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-700 dark:bg-violet-600 dark:shadow-violet-600/30 dark:hover:bg-violet-500";

export function Hero() {
  return (
    <div
      id="home"
      className="relative grid items-center gap-10 overflow-visible rounded-[2rem] bg-transparent p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:px-6"
    >
      <div className="relative z-10 flex flex-col justify-center gap-6 lg:pr-4">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-3 py-1 font-mono text-xs text-indigo-800 dark:border-violet-500/30 dark:bg-white/5 dark:text-violet-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500 dark:bg-violet-400" />
          {site.hero.greeting}
        </div>

        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          <span className="bg-gradient-to-r from-indigo-600 to-sky-600 bg-clip-text text-transparent dark:from-violet-300 dark:to-fuchsia-300">
            {`{${site.brand.role}}`}
          </span>{" "}
          <span className="text-slate-800 dark:text-slate-100">
            {site.brand.roleSuffix}
          </span>
          <span className="ml-1 inline-block h-8 w-0.5 animate-pulse bg-indigo-500 align-middle dark:bg-violet-400" />
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          I build modern web apps with{" "}
          <span className="font-medium text-indigo-700 dark:text-violet-300">
            Node.js
          </span>
          ,{" "}
          <span className="font-medium text-indigo-700 dark:text-violet-300">
            React
          </span>
          ,{" "}
          <span className="font-medium text-indigo-700 dark:text-violet-300">
            Next.js
          </span>
          ,{" "}
          <span className="font-medium text-indigo-700 dark:text-violet-300">
            MongoDB
          </span>
          , and{" "}
          <span className="font-medium text-indigo-700 dark:text-violet-300">
            PostgreSQL
          </span>
          .
        </p>

        <div className="flex flex-wrap gap-2.5">
          {stack.map((Icon, i) => (
            <span
              key={i}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-xl text-indigo-600 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md dark:border-white/10 dark:bg-white/[0.06] dark:text-violet-300 dark:hover:border-violet-500/40"
            >
              <Icon aria-hidden />
            </span>
          ))}
        </div>

        <div className="flex flex-col items-start gap-3">
          <a
            href={site.hero.resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className={heroCtaClassName}
          >
            <Download className="h-4 w-4" aria-hidden />
            Download my Resume
          </a>
          {site.hero.bootcampCertificateUrl ? (
            <a
              href={site.hero.bootcampCertificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={heroCtaClassName}
            >
              <Award className="h-4 w-4 shrink-0" aria-hidden />
              View bootcamp certificate
            </a>
          ) : null}
        </div>
      </div>

      <div className="relative z-10 mt-10 flex w-full justify-center self-center lg:mt-0 lg:justify-end">
        <div
          className="relative aspect-[3/4] w-[min(88vw,260px)] overflow-hidden rounded-2xl drop-shadow-[0_24px_48px_rgba(15,23,42,0.2)] sm:w-[min(88vw,300px)] lg:w-[min(34vw,340px)] xl:w-[min(34vw,380px)] dark:drop-shadow-[0_28px_56px_rgba(0,0,0,0.55)]"
        >
          <Image
            src={site.hero.imageSrc}
            alt={site.hero.imageAlt}
            fill
            sizes="(max-width:640px) 88vw, (max-width:1024px) 320px, 400px"
            className="object-cover object-[center_18%]"
            priority
          />
        </div>
      </div>
    </div>
  );
}
