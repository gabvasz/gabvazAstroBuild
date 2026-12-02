import { defaultLang, getLocalizedPath, type Lang } from "../i18n/ui";

export type ServiceShape =
  | "code"
  | "wordpress"
  | "performance"
  | "seo"
  | "frameworks"
  | "tracking"
  | "brand";

export type Service = {
  id: string;
  title: string;
  description: string;
  shape: ServiceShape;
  href: string;
  deliverables: string[];
  processNote: string;
};

type LocalizedService = {
  id: string;
  shape: ServiceShape;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  deliverables: Record<Lang, string[]>;
  processNote: Record<Lang, string>;
};

const localizedServices: LocalizedService[] = [
  {
    id: "web-development",
    shape: "code",
    title: {
      en: "Web Development",
      "pt-br": "Desenvolvimento Web",
    },
    description: {
      en: "Bespoke websites engineered for clarity, speed, and maintainability—from semantic markup to modern front-end architecture.",
      "pt-br":
        "Sites sob medida feitos para clareza, velocidade e manutenção fácil — do HTML semântico à arquitetura front-end moderna.",
    },
    deliverables: {
      en: [
        "Responsive layout built from semantic HTML and clean CSS tokens",
        "Component architecture tailored to your content and editorial workflow",
        "Cross-browser QA, accessibility checks, and launch support",
      ],
      "pt-br": [
        "Layout responsivo construído com HTML semântico e tokens CSS organizados",
        "Arquitetura de componentes sob medida para o seu conteúdo e fluxo editorial",
        "Testes entre navegadores, checagens de acessibilidade e suporte no lançamento",
      ],
    },
    processNote: {
      en: "Placeholder workflow: discovery and content mapping, interactive prototype review, production build, and documented handoff.",
      "pt-br":
        "Fluxo placeholder: alinhamento e mapa de conteúdo, revisão em staging interativo, build final e entrega documentada.",
    },
  },
  {
    id: "wordpress",
    shape: "wordpress",
    title: {
      en: "WordPress",
      "pt-br": "WordPress",
    },
    description: {
      en: "Custom themes, Gutenberg blocks, ACF Pro content models, and WooCommerce stores built without bloated page builders.",
      "pt-br":
        "Temas sob medida, blocos Gutenberg, modelos de conteúdo com ACF Pro e lojas WooCommerce sem page builders pesados.",
    },
    deliverables: {
      en: [
        "Custom theme and native Gutenberg blocks tailored for your team",
        "Structured ACF Pro fields, custom post types, and options pages",
        "WooCommerce store setup, custom checkout flows, and plugin hygiene",
      ],
      "pt-br": [
        "Tema próprio e blocos Gutenberg nativos pensados para a equipe editar fácil",
        "Campos estruturados com ACF Pro, post types e páginas de opções",
        "Configuração WooCommerce, fluxos de checkout sob medida e base enxuta",
      ],
    },
    processNote: {
      en: "Placeholder workflow: content-model planning, clean theme engineering in staging, editor training, and ongoing maintenance options.",
      "pt-br":
        "Fluxo placeholder: modelagem de conteúdo, desenvolvimento limpo em staging, treinamento de editores e plano opcional de manutenção.",
    },
  },
  {
    id: "performance",
    shape: "performance",
    title: {
      en: "Performance",
      "pt-br": "Performance",
    },
    description: {
      en: "Core Web Vitals optimization, asset pipelines, caching, and lean islands so every page loads fast on real mobile devices.",
      "pt-br":
        "Otimização de Core Web Vitals, pipeline de ativos, cache e islands enxutas para carregamento rápido em dispositivos móveis.",
    },
    deliverables: {
      en: [
        "LCP, INP, and CLS bottleneck audit with prioritized fixes",
        "Image, font, and JavaScript bundle optimization",
        "Caching, CDN headers, and before/after benchmark report",
      ],
      "pt-br": [
        "Auditoria de gargalos de LCP, INP e CLS com plano de ação priorizado",
        "Otimização de imagens, fontes e redução de JavaScript no carregamento",
        "Ajustes de cache, CDN e relatório comparativo de antes e depois",
      ],
    },
    processNote: {
      en: "Placeholder workflow: field and lab baseline audit, targeted code and asset improvements, and post-deploy Core Web Vitals verification.",
      "pt-br":
        "Fluxo placeholder: diagnóstico em campo e laboratório, otimizações cirúrgicas em código e ativos, e validação pós-publicação.",
    },
  },
  {
    id: "seo",
    shape: "seo",
    title: {
      en: "SEO",
      "pt-br": "SEO",
    },
    description: {
      en: "Technical SEO foundations: clean crawlable structure, schema markup, metadata discipline, and search-ready site architecture.",
      "pt-br":
        "Fundamentos de SEO técnico: estrutura rastreável, dados estruturados, metadados consistentes e arquitetura pronta para busca.",
    },
    deliverables: {
      en: [
        "Technical crawlability, sitemap, canonicals, and redirect hygiene",
        "JSON-LD structured data and Open Graph / metadata templates",
        "Semantic heading hierarchy and internal linking cleanup",
      ],
      "pt-br": [
        "Saúde técnica de rastreamento, sitemaps, canonicals e redirecionamentos",
        "Dados estruturados JSON-LD e templates de metadados / Open Graph",
        "Hierarquia semântica de títulos e organização de links internos",
      ],
    },
    processNote: {
      en: "Placeholder workflow: Search Console and crawl review, schema & metadata implementation, and clean migration safeguards.",
      "pt-br":
        "Fluxo placeholder: revisão de Search Console e rastreamento, implementação de schema e metadados, e proteção em migrações.",
    },
  },
  {
    id: "javascript-frameworks",
    shape: "frameworks",
    title: {
      en: "JavaScript Frameworks",
      "pt-br": "Frameworks JavaScript",
    },
    description: {
      en: "Interactive interfaces and applications powered by Astro, React, TypeScript, and Next.js when a project calls for rich state.",
      "pt-br":
        "Interfaces interativas e aplicações com Astro, React, TypeScript e Next.js quando o projeto exige interatividade rica.",
    },
    deliverables: {
      en: [
        "Type-safe React, TypeScript, Next.js, or Astro islands architecture",
        "Accessible UI components with predictable state and keyboard support",
        "API integrations, headless CMS connections, and static/SSR deployment",
      ],
      "pt-br": [
        "Arquitetura tipada em React, TypeScript, Next.js ou Astro islands",
        "Componentes acessíveis com estado previsível e suporte a teclado",
        "Integrações com APIs, CMS headless e deploy estático ou SSR",
      ],
    },
    processNote: {
      en: "Placeholder workflow: architecture selection (islands vs full app), modular component build, and automated build verification.",
      "pt-br":
        "Fluxo placeholder: definição de arquitetura (islands ou SPA/SSR), construção modular de componentes e verificação automatizada.",
    },
  },
  {
    id: "tracking",
    shape: "tracking",
    title: {
      en: "Tracking",
      "pt-br": "Rastreamento",
    },
    description: {
      en: "Reliable GA4, Google Tag Manager, conversion events, and CRM integrations so marketing decisions rest on clean data.",
      "pt-br":
        "GA4, Google Tag Manager, eventos de conversão e integrações com CRM para decisões de marketing baseadas em dados confiáveis.",
    },
    deliverables: {
      en: [
        "Structured GA4 & Google Tag Manager container and dataLayer setup",
        "Form submission, lead, and ecommerce conversion event validation",
        "Consent-aware tag governance and CRM / webhook lead routing",
      ],
      "pt-br": [
        "Estruturação de GA4, Google Tag Manager e camada de dados (dataLayer)",
        "Validação de eventos de formulário, leads e conversões de e-commerce",
        "Governança de tags com consentimento e envio de leads para CRM",
      ],
    },
    processNote: {
      en: "Placeholder workflow: measurement plan alignment, clean dataLayer implementation, and end-to-end event QA in preview mode.",
      "pt-br":
        "Fluxo placeholder: plano de mensuração, implementação limpa do dataLayer e validação ponta a ponta antes de publicar.",
    },
  },
  {
    id: "brand-design",
    shape: "brand",
    title: {
      en: "Brand Design",
      "pt-br": "Design de Marca",
    },
    description: {
      en: "Visual identity, typography systems, and design tokens that translate seamlessly from brand guidelines into living UI.",
      "pt-br":
        "Identidade visual, sistemas tipográficos e tokens de design que passam com naturalidade do guia de marca para interfaces vivas.",
    },
    deliverables: {
      en: [
        "Core visual direction, color palette, and accessible contrast tokens",
        "Typographic hierarchy and reusable UI component styling",
        "Brand-to-web guidelines ready for future pages and campaigns",
      ],
      "pt-br": [
        "Direção visual, paleta de cores e tokens com contraste acessível",
        "Hierarquia tipográfica e sistema de estilo para componentes reutilizáveis",
        "Guia prático de marca aplicada à web pronto para novas páginas",
      ],
    },
    processNote: {
      en: "Placeholder workflow: visual exploration, typography and token system definition, and direct implementation in code.",
      "pt-br":
        "Fluxo placeholder: exploração visual, definição de tipografia e tokens de cor, e aplicação direta em código.",
    },
  },
];

export function getServices(lang: Lang = defaultLang): Service[] {
  return localizedServices.map((s) => ({
    id: s.id,
    shape: s.shape,
    title: s.title[lang] ?? s.title[defaultLang],
    description: s.description[lang] ?? s.description[defaultLang],
    href: getLocalizedPath(`/services/${s.id}`, lang),
    deliverables: s.deliverables[lang] ?? s.deliverables[defaultLang],
    processNote: s.processNote[lang] ?? s.processNote[defaultLang],
  }));
}
