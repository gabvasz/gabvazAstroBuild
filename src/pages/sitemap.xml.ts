import type { APIRoute } from "astro";
import { getProjects } from "../data/projects";
import { getServices } from "../data/services";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL("https://gabvaz.com")).toString().replace(/\/$/, "");

  const paths = [
    "/",
    "/about/",
    "/projects/",
    "/contact/",
    "/pt-br/",
    "/pt-br/sobre/",
    "/pt-br/projetos/",
    "/pt-br/contato/",
    ...getProjects("en").map((p) => `/projects/${p.id}/`),
    ...getProjects("pt-br").map((p) => `/pt-br/projetos/${p.id}/`),
    ...getServices("en").map((s) => `/services/${s.id}/`),
    ...getServices("pt-br").map((s) => `/pt-br/servicos/${s.slug}/`),
  ];

  const urls = paths
    .map((path) => `  <url>\n    <loc>${escapeXml(`${origin}${path}`)}</loc>\n  </url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
