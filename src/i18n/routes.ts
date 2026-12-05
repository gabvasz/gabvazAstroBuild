import type { Lang } from "./ui";

type LocaleMap = Record<Lang, string>;

export const dirSlugs = {
  about: { en: "about", "pt-br": "sobre" },
  projects: { en: "projects", "pt-br": "projetos" },
  contact: { en: "contact", "pt-br": "contato" },
  services: { en: "services", "pt-br": "servicos" },
} as const satisfies Record<string, LocaleMap>;

export const serviceSlugs = {
  "web-development": { en: "web-development", "pt-br": "desenvolvimento-web" },
  wordpress: { en: "wordpress", "pt-br": "wordpress" },
  performance: { en: "performance", "pt-br": "performance" },
  seo: { en: "seo", "pt-br": "seo" },
  "javascript-frameworks": { en: "javascript-frameworks", "pt-br": "frameworks-javascript" },
  "analytics-tagging": { en: "analytics-tagging", "pt-br": "analytics-e-tagueamento" },
  "brand-identity": { en: "brand-identity", "pt-br": "identidade-visual" },
  "ai-automation": { en: "ai-automation", "pt-br": "ia-e-automacao" },
  "headless-wordpress": { en: "headless-wordpress", "pt-br": "wordpress-headless" },
} as const satisfies Record<string, LocaleMap>;

export type DirKey = keyof typeof dirSlugs;
export type ServiceId = keyof typeof serviceSlugs;

function normalizeSegment(segment: string): string {
  return segment
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function buildReverseMap<K extends string>(table: Record<K, LocaleMap>): Map<string, K> {
  const map = new Map<string, K>();
  for (const key of Object.keys(table) as K[]) {
    map.set(normalizeSegment(key), key);
    for (const slug of Object.values(table[key])) {
      map.set(normalizeSegment(slug), key);
    }
  }
  return map;
}

const dirLookup = buildReverseMap(dirSlugs);
const serviceLookup = buildReverseMap(serviceSlugs);

export function getServiceSlug(id: string, lang: Lang): string {
  const key = serviceLookup.get(normalizeSegment(id));
  return key ? serviceSlugs[key][lang] : id;
}

/** Translates a locale-free path (with optional ?query / #hash) into the target language URL. */
export function translateRoutePath(pathWithoutLocale: string, targetLang: Lang): string {
  const match = pathWithoutLocale.match(/^([^?#]*)(.*)$/);
  const rawPathname = match?.[1] ?? pathWithoutLocale;
  const suffix = match?.[2] ?? "";

  const segments = rawPathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return targetLang === "en" ? `/${suffix}` : `/${targetLang}/${suffix}`;
  }

  const mapped = [...segments];
  const dirKey = dirLookup.get(normalizeSegment(segments[0]));
  if (dirKey) {
    mapped[0] = dirSlugs[dirKey][targetLang];

    if (dirKey === "services" && segments[1]) {
      const serviceKey = serviceLookup.get(normalizeSegment(segments[1]));
      if (serviceKey) {
        mapped[1] = serviceSlugs[serviceKey][targetLang];
      }
    }
  }

  const translated = `/${mapped.join("/")}${suffix}`;
  return targetLang === "en" ? translated : `/${targetLang}${translated}`;
}
