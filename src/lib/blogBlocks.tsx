import { richLine } from "@/lib/richText";

export type BlogContentBlock =
  | string
  | { readonly h2: string }
  | { readonly h3: string }
  | { readonly ul: readonly string[] };

const pClass =
  "leading-relaxed text-slate-700 dark:text-slate-300 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1 [&_code]:font-mono [&_code]:text-sm dark:[&_code]:bg-white/10";

const liClass = "leading-relaxed text-slate-700 dark:text-slate-300";

export function BlogContentRenderer({
  blocks,
}: {
  blocks: readonly BlogContentBlock[];
}) {
  return (
    <div className="mt-10 space-y-5 text-base text-slate-700 dark:text-slate-300">
      {blocks.map((block, i) => (
        <BlogBlock key={i} block={block} />
      ))}
    </div>
  );
}

function BlogBlock({ block }: { block: BlogContentBlock }) {
  if (typeof block === "string") {
    return <p className={pClass}>{richLine(block)}</p>;
  }
  if ("h2" in block) {
    return (
      <h2 className="border-b border-slate-200 pb-2 pt-2 text-xl font-bold tracking-tight text-slate-900 first:pt-0 dark:border-white/10 dark:text-white">
        {block.h2}
      </h2>
    );
  }
  if ("h3" in block) {
    return (
      <h3 className="pt-2 text-lg font-semibold text-slate-900 dark:text-white">
        {block.h3}
      </h3>
    );
  }
  if ("ul" in block) {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-indigo-600 dark:marker:text-violet-400">
        {block.ul.map((item, j) => (
          <li key={j} className={liClass}>
            {richLine(item)}
          </li>
        ))}
      </ul>
    );
  }
  return null;
}
