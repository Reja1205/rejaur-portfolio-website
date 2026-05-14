import { appPath } from "@/lib/basePath";

/** On routes outside `/`, hash links must include `/` so they hit the homepage. */
export function siteHashHref(href: string) {
  return href.startsWith("#") ? appPath(`/${href}`) : href;
}
