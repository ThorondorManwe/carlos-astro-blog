export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return value === "en" || value === "es";
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split("/");
  if (firstSegment === "es") {
    return "es";
  }
  return defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/es" || pathname === "/es/") {
    return "/";
  }
  if (pathname.startsWith("/es/")) {
    return pathname.slice(3);
  }
  return pathname || "/";
}

export function localizePath(path: string, locale: Locale): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://") || path.startsWith("mailto:") || path.startsWith("#")) {
    return path;
  }

  const [pathnamePart, hashPart] = path.split("#");
  const [rawPathname, queryPart] = pathnamePart.split("?");

  const normalized = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;
  const unlocalized = stripLocalePrefix(normalized);

  let localized: string;
  if (locale === defaultLocale) {
    localized = unlocalized;
  } else if (unlocalized === "/") {
    localized = `/${locale}/`;
  } else {
    localized = `/${locale}${unlocalized}`;
  }

  const query = queryPart ? `?${queryPart}` : "";
  const hash = hashPart ? `#${hashPart}` : "";
  return `${localized}${query}${hash}`;
}

export function getSwitchLocalePath(pathname: string, targetLocale: Locale): string {
  const unlocalized = stripLocalePrefix(pathname).replace(/\/$/, "") || "/";
  if (unlocalized === "/404" || unlocalized === "/404.html") {
    return localizePath("/", targetLocale);
  }
  return localizePath(pathname, targetLocale);
}

export function stripLocaleFromSlug(slug: string): string {
  return slug.replace(/^(en|es)\//, "");
}

export function getEntryLocale(id: string): Locale {
  return id.startsWith("es/") ? "es" : "en";
}
