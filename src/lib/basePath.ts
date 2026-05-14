/**
 * Optional subpath when the app is not served from the domain root (e.g. GitHub Pages project site).
 * Set `NEXT_PUBLIC_BASE_PATH=/your-repo-name` in `.env.local` and redeploy. Omit for Vercel root.
 */
export function getBasePath(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
  if (!raw || raw === "/") return undefined;
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const noTrail = withSlash.replace(/\/+$/, "");
  return noTrail === "" ? undefined : noTrail;
}

/** Prefix internal paths (must match `basePath` in `next.config.ts` when set). */
export function appPath(path: string): string {
  const base = getBasePath() ?? "";
  if (!path.startsWith("/")) {
    return `${base}/${path}`.replace(/\/{2,}/g, "/");
  }
  if (base === "") return path;
  return `${base}${path}`;
}
