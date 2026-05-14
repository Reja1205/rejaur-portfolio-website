"use client";

import Link from "next/link";
import { ChevronUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { site } from "@/lib/site";
import { siteHashHref } from "@/lib/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden border-t border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100 py-14 dark:border-white/[0.06] dark:from-[#080b12] dark:to-[#06080f]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5] dark:opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgb(148 163 184 / 0.2) 1px, transparent 1px), linear-gradient(90deg, rgb(148 163 184 / 0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl dark:bg-violet-600/15" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-sky-400/15 blur-3xl dark:bg-fuchsia-600/10" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid gap-10 font-mono text-sm md:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-indigo-800 dark:text-violet-300">
              {site.brand.fullName}
            </p>
            <p className="mt-3 max-w-xs text-slate-600 dark:text-slate-400">
              {site.brand.tagline}
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
                aria-label="GitHub"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${site.social.email}`}
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-violet-500/40 dark:hover:text-violet-200"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div>
            <p className="text-lg font-bold text-indigo-800 dark:text-violet-300">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400">
              {site.footer.quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={siteHashHref(l.href)}
                    className="hover:text-indigo-800 dark:hover:text-violet-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-lg font-bold text-indigo-800 dark:text-violet-300">
              Get In Touch
            </p>
            <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400">
              <li>{site.social.email}</li>
              {site.contact.phone ? <li>{site.contact.phone}</li> : null}
              <li>{site.contact.address}</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center font-mono text-xs text-slate-500 dark:text-slate-500">
          © {year} {site.footer.copyrightName}. All rights reserved.
        </p>
      </div>

      <button
        type="button"
        className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 transition hover:bg-indigo-700 dark:bg-violet-600 dark:shadow-violet-600/25 dark:hover:bg-violet-500"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
