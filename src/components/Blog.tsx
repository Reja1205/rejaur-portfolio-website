import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/SectionShell";
import { site } from "@/lib/site";
import { appPath } from "@/lib/basePath";

export function Blog() {
  return (
    <SectionShell id="blog" glow="tr">
      <div className="pointer-events-none absolute right-8 top-8 h-28 w-28 rounded-full border border-indigo-200/40 dark:border-violet-500/10" />
      <div className="pointer-events-none absolute right-12 top-12 h-20 w-20 rounded-full border border-sky-200/30 dark:border-fuchsia-500/10" />

      <div className="px-6 py-10 sm:px-10 sm:py-12">
        <h2 className="text-center font-mono text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          Latest Blog Posts
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-slate-600 dark:text-slate-400">
          Click a card — the full post opens on its own page (check the address bar for{" "}
          <span className="font-mono text-indigo-700 dark:text-violet-300">/blog/…</span>).
        </p>

        <div className="relative z-20 mt-10 grid gap-6 md:grid-cols-3">
          {site.blog.map((post) => (
            <a
              key={post.slug}
              href={appPath(`/blog/${post.slug}`)}
              aria-label={`Read article: ${post.title}`}
              className="group block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-violet-500/25"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={post.imageSrc}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-indigo-900 shadow-sm dark:bg-slate-900/95 dark:text-violet-200">
                  {post.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {post.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" aria-hidden />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden />
                    {post.readTime}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-700 group-hover:text-indigo-900 dark:text-violet-300 dark:group-hover:text-violet-200">
                  Read article <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          <span className="h-2 w-8 rounded-full bg-indigo-600 dark:bg-violet-400" />
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>
      </div>
    </SectionShell>
  );
}
