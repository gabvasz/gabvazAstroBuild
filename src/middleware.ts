import { defineMiddleware } from "astro:middleware";

const ASSET_EXT_RE = /\.[a-z0-9]{1,8}$/i;
const SKIP_PREFIXES = ["/_astro/", "/@", "/node_modules/", "/src/"];

function normalizePathname(pathname: string): string {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }

  return decoded
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;

  if (
    pathname === "/" ||
    ASSET_EXT_RE.test(pathname) ||
    SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return next();
  }

  const normalized = normalizePathname(pathname);
  if (normalized && normalized !== pathname) {
    return context.redirect(`${normalized}${search}`, 301);
  }

  return next();
});
