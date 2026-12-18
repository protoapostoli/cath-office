export type Lang = "en" | "es";

export const APP_URL = "https://app.catholicoffice.com";

/**
 * The address of a page on this site in the given language ("/contact" → "/es/contact").
 */
export function sitePath(lang: Lang, path: string): string {
  if (lang === "en") {
    return path;
  }

  return path === "/" ? "/es/" : `/es${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * A help guide page in the given language ("getting-started/setup/").
 */
export function helpUrl(lang: Lang, page = ""): string {
  return `https://help.catholicoffice.com/${lang === "es" ? "es/" : ""}${page}`;
}
