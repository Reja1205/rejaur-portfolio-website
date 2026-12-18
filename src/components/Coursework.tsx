"use client";

import { useState } from "react";
import { coursework } from "@/lib/coursework";

const courses = Array.from(new Set<string>(coursework.map(item => item.course)));
const fieldStyle = "mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white";

export function Coursework() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/);
  const filtering = Boolean(query.trim() || type);
  const [expanded, setExpanded] = useState<string[]>([]);
  const results = coursework.filter(item => {
    const text = [item.course, item.code, item.kind, item.title].join(" ").toLowerCase();
    const category = /lab|packet tracer/i.test(item.kind) ? "labs" : "other";
    return (!type || type === category || type === item.kind) &&
      words.every(word => text.includes(word));
  });

  return (
    <div id="coursework" className="mt-6 scroll-mt-28">
      <h3 className="text-2xl font-semibold">Completed coursework</h3>
      <div className="mt-5 grid items-end gap-4 md:grid-cols-[1fr_1fr_auto]">
        <label className="min-w-0 font-medium">
          Search coursework
          <input type="search" placeholder="RADIUS, encryption, 125.4.1…" className={fieldStyle}
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <label className="min-w-0 font-medium">
          Type
          <select className={fieldStyle} value={type} onChange={event => setType(event.target.value)}>
            <option value="">All coursework</option>
            <option value="labs">All labs</option>
            <option value="Packet Tracer">Packet Tracer</option>
            <option value="other">Activities, assessments &amp; badges</option>
          </select>
        </label>
        <button type="button" className="min-h-12 rounded-xl bg-indigo-700 px-4 font-medium text-white hover:bg-indigo-800"
          onClick={() => { setQuery(""); setType(""); setExpanded([]); }}>
          Clear filters
        </button>
      </div>
      <p role="status" className="my-4 text-slate-600 dark:text-slate-300">
        {results.length ? `${results.length} of ${coursework.length} completed items` : "No matches. Try another topic or clear the filters."}
      </p>
      {courses.map(course => {
        const rows = results.filter(item => item.course === course);
        if (!rows.length) return null;
        return (
          <div key={course} className="border-t border-slate-300 dark:border-slate-700">
            <button type="button"
              aria-expanded={filtering || expanded.includes(course)}
              onClick={() => {
                if (filtering) {
                  setQuery("");
                  setType("");
                  setExpanded([course]);
                  return;
                }
                setExpanded(current => current.includes(course)
                  ? current.filter(name => name !== course)
                  : [...current, course]);
              }}
              className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-indigo-800 dark:text-violet-200">
              {course} ({rows.length})
              <span aria-hidden="true">{filtering ? "View course" : expanded.includes(course) ? "−" : "+"}</span>
            </button>
            <ul hidden={!filtering && !expanded.includes(course)} className="divide-y divide-slate-200 dark:divide-slate-700">
              {rows.map(item => (
                <li key={item.code + item.title} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{item.kind} · {item.code}</p>
                    <p className="font-medium">{item.title}</p>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2 text-sm text-slate-600 dark:text-slate-300">
                    {item.documents.length ? item.documents.map(doc => (
                      <a key={doc.url} className="font-semibold underline underline-offset-4" href={doc.url}>{doc.label}</a>
                    )) : "Write-up pending"}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
