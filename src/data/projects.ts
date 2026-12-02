import { defaultLang, getLocalizedPath, type Lang } from "../i18n/ui";

export type ProjectMedia = {
  type: "video" | "image";
  src: string;
  poster: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  media: ProjectMedia;
  href: string;
};

type LocalizedProject = {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  media: ProjectMedia;
};

const localizedProjects: LocalizedProject[] = [
  {
    id: "atelier-editorial",
    title: {
      en: "Atelier Editorial",
      "pt-br": "Atelier Editorial",
    },
    description: {
      en: "Custom WordPress theme built with Gutenberg blocks and ACF Pro for a fast, design-led publishing workflow.",
      "pt-br":
        "Tema WordPress sob medida com blocos Gutenberg e ACF Pro para um fluxo editorial rápido e focado em design.",
    },
    media: {
      type: "image",
      src: "/projects/project-01.svg",
      poster: "/projects/project-01-poster.svg",
    },
  },
  {
    id: "kora-commerce",
    title: {
      en: "Kora Commerce",
      "pt-br": "Kora Commerce",
    },
    description: {
      en: "Tailored WooCommerce storefront with a streamlined checkout, ERP sync, and server-side conversion tracking.",
      "pt-br":
        "Loja WooCommerce personalizada com checkout simplificado, integração com ERP e rastreamento de conversões.",
    },
    media: {
      type: "image",
      src: "/projects/project-02.svg",
      poster: "/projects/project-02-poster.svg",
    },
  },
  {
    id: "pulse-analytics",
    title: {
      en: "Pulse Analytics",
      "pt-br": "Pulse Analytics",
    },
    description: {
      en: "Headless WordPress paired with Astro islands, delivering sub-second loads and clean structured data.",
      "pt-br":
        "WordPress headless combinado com Astro islands, entregando carregamento instantâneo e dados estruturados.",
    },
    media: {
      type: "image",
      src: "/projects/project-03.svg",
      poster: "/projects/project-03-poster.svg",
    },
  },
  {
    id: "forma-studio",
    title: {
      en: "Forma Studio",
      "pt-br": "Forma Studio",
    },
    description: {
      en: "Interactive portfolio built with React and TypeScript, balancing rich motion with accessibility and performance.",
      "pt-br":
        "Portfólio interativo em React e TypeScript, equilibrando animações fluidas com acessibilidade e performance.",
    },
    media: {
      type: "image",
      src: "/projects/project-04.svg",
      poster: "/projects/project-04-poster.svg",
    },
  },
  {
    id: "verve-ops",
    title: {
      en: "Verve Ops",
      "pt-br": "Verve Ops",
    },
    description: {
      en: "AI-assisted content and CRM automation pipeline that cuts repetitive publishing tasks across marketing teams.",
      "pt-br":
        "Fluxo de automação de conteúdo e CRM com IA que elimina tarefas repetitivas em times de marketing.",
    },
    media: {
      type: "image",
      src: "/projects/project-05.svg",
      poster: "/projects/project-05-poster.svg",
    },
  },
  {
    id: "nord-architecture",
    title: {
      en: "Nord Architecture",
      "pt-br": "Nord Architecture",
    },
    description: {
      en: "Minimal showcase site with bilingual routing, responsive art direction, and a modular component library.",
      "pt-br":
        "Site vitrine minimalista com rotas bilíngues, direção de arte responsiva e biblioteca modular de componentes.",
    },
    media: {
      type: "image",
      src: "/projects/project-06.svg",
      poster: "/projects/project-06-poster.svg",
    },
  },
];

export function getProjects(lang: Lang = defaultLang): Project[] {
  return localizedProjects.map((p) => ({
    id: p.id,
    title: p.title[lang] ?? p.title[defaultLang],
    description: p.description[lang] ?? p.description[defaultLang],
    media: p.media,
    href: getLocalizedPath(`/projects/${p.id}`, lang),
  }));
}
