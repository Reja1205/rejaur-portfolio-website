"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa6";
import { site } from "@/lib/site";
import { siteHashHref } from "@/lib/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 shadow-md shadow-slate-200/50 backdrop-blur-md dark:border-white/10 dark:bg-[#0c101c]/85 dark:shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:px-6">
        <Link
          href={siteHashHref("#home")}
          className="flex shrink-0 items-center gap-2 font-mono text-sm font-semibold text-slate-900 dark:text-white sm:text-base"
        >
          <span className="text-indigo-600 dark:text-violet-400">{site.brand.logo}</span>
          <span>{site.brand.name}</span>
        </Link>

        <nav className="hidden flex-1 justify-center lg:flex">
          <ul className="flex flex-wrap items-center justify-center gap-1 text-sm text-slate-600 dark:text-slate-300">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={siteHashHref(item.href)}
                  className="rounded-lg px-3 py-2 transition hover:bg-indigo-50 hover:text-indigo-800 dark:hover:bg-white/5 dark:hover:text-violet-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            {site.social.facebook ? (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
                aria-label="Facebook"
              >
                <FaFacebook className="h-4 w-4" />
              </a>
            ) : null}
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
              aria-label="GitHub"
            >
              <FaGithub className="h-4 w-4" />
            </a>
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white p-2 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200/90 bg-white/95 p-4 shadow-lg dark:border-white/10 dark:bg-[#0c101c]/95 lg:hidden">
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={siteHashHref(item.href)}
                  className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-indigo-50 hover:text-indigo-900 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-violet-200"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
