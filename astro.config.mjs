// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: "https://gabvaz.com",

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()],

  i18n: {
    defaultLocale: "en",
    locales: ["en", "pt-br"],
    routing: { prefixDefaultLocale: false },
  },

  redirects: {
    // Bare directory roots -> Home section or localized showcase
    "/services": "/#services",
    "/pt-br/servicos": "/pt-br/#services",
    "/skills": "/#services",
    "/pt-br/skills": "/pt-br/#services",
    "/habilidades": "/pt-br/#services",
    "/pt-br/habilidades": "/pt-br/#services",

    // Root PT-BR directory shortcuts (redirect to /pt-br/*)
    "/sobre": "/pt-br/sobre",
    "/projetos": "/pt-br/projetos",
    "/contato": "/pt-br/contato",
    "/servicos": "/pt-br/servicos",

    // Renamed & legacy service slug redirects
    "/services/tracking": "/services/analytics-tagging",
    "/services/brand-design": "/services/brand-identity",
    "/pt-br/servicos/rastreamento": "/pt-br/servicos/analytics-e-tagueamento",
    "/pt-br/servicos/design-de-marca": "/pt-br/servicos/identidade-visual",

    // Renamed project slug redirects
    "/projects/acp-curitiba": "/projects/acp",
    "/pt-br/projetos/acp-curitiba": "/pt-br/projetos/acp",

    // Legacy /pt-br/* English slugs -> localized PT-BR slugs
    "/pt-br/about": "/pt-br/sobre",
    "/pt-br/projects": "/pt-br/projetos",
    "/pt-br/projects/vellum-inc": "/pt-br/projetos/vellum-inc",
    "/pt-br/projects/hospital-otorrinos": "/pt-br/projetos/hospital-otorrinos",
    "/pt-br/projects/bom-pastor-ong": "/pt-br/projetos/bom-pastor-ong",
    "/pt-br/projects/acp": "/pt-br/projetos/acp",
    "/pt-br/projects/acp-curitiba": "/pt-br/projetos/acp",
    "/pt-br/projects/fulcrum-digital": "/pt-br/projetos/fulcrum-digital",
    "/pt-br/projects/map-offices": "/pt-br/projetos/map-offices",
    "/pt-br/contact": "/pt-br/contato",
    "/pt-br/services": "/pt-br/servicos",
    "/pt-br/services/web-development": "/pt-br/servicos/desenvolvimento-web",
    "/pt-br/services/wordpress": "/pt-br/servicos/wordpress",
    "/pt-br/services/performance": "/pt-br/servicos/performance",
    "/pt-br/services/seo": "/pt-br/servicos/seo",
    "/pt-br/services/javascript-frameworks": "/pt-br/servicos/frameworks-javascript",
    "/pt-br/services/tracking": "/pt-br/servicos/analytics-e-tagueamento",
    "/pt-br/services/brand-design": "/pt-br/servicos/identidade-visual",
    "/pt-br/services/analytics-tagging": "/pt-br/servicos/analytics-e-tagueamento",
    "/pt-br/services/brand-identity": "/pt-br/servicos/identidade-visual",
    "/pt-br/services/ai-automation": "/pt-br/servicos/ia-e-automacao",
    "/pt-br/services/headless-wordpress": "/pt-br/servicos/wordpress-headless",
  },
});
