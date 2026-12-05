import { getServiceSlug } from "../i18n/routes";
import { defaultLang, getLocalizedPath, type Lang } from "../i18n/ui";

export type ServiceShape =
  | "code"
  | "wordpress"
  | "performance"
  | "seo"
  | "frameworks"
  | "tracking"
  | "brand"
  | "ai"
  | "headless";

export type Service = {
  id: string;
  slug: string;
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
      en: "We map out goals and content together, then I handle design alignment, build, QA, and launch end-to-end with documented handoff.",
      "pt-br":
        "Alinhamos objetivos e conteúdo juntos e eu conduzo o projeto de ponta a ponta — da interface à implementação, testes e lançamento documentado.",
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
      en: "Custom themes, Gutenberg blocks or Elementor builds, ACF content structures, and plugins engineered for easy editing.",
      "pt-br":
        "Temas próprios, blocos Gutenberg ou Elementor, estruturas de conteúdo em ACF e plugins sob medida para editar com facilidade.",
    },
    deliverables: {
      en: [
        "Custom themes and block patterns (Gutenberg or Elementor)",
        "Custom post types and ACF content structures",
        "Custom plugins and REST API integrations",
        "Agentic AI and automation workflows for WordPress",
        "Migrations, forms and editor training",
      ],
      "pt-br": [
        "Temas personalizados e block patterns (Gutenberg ou Elementor)",
        "Custom post types e estruturas de conteúdo com ACF",
        "Plugins personalizados e integrações via REST API",
        "Agentic AI e fluxos de automação para WordPress",
        "Migrações, formulários e treinamento para editores",
      ],
    },
    processNote: {
      en: "I plan the structure with you, build the theme and plugins, then train your team to manage it without developer help.",
      "pt-br":
        "Planejo a estrutura com você, desenvolvo o tema e os plugins e treino sua equipe para gerenciar o site sem depender de um desenvolvedor.",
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
      en: "Faster load times and better Core Web Vitals through image, code, caching and database optimization.",
      "pt-br":
        "Carregamento mais rápido e melhores Core Web Vitals com otimização de imagens, código, cache e banco de dados.",
    },
    deliverables: {
      en: [
        "Performance audit with prioritized fixes",
        "Image, font and asset optimization",
        "Caching and CDN setup",
        "Database and plugin cleanup",
        "Before-and-after Core Web Vitals report",
      ],
      "pt-br": [
        "Auditoria de performance com correções priorizadas",
        "Otimização de imagens, fontes e arquivos",
        "Configuração de cache e CDN",
        "Limpeza de banco de dados e plugins",
        "Relatório de Core Web Vitals antes e depois",
      ],
    },
    processNote: {
      en: "I measure first, fix what matters most, then measure again so you can see the difference.",
      "pt-br":
        "Meço primeiro, corrijo o que mais pesa e meço de novo para você ver a diferença.",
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
      en: "Technical SEO and structured data that help search engines and AI assistants understand, rank and cite your pages.",
      "pt-br":
        "SEO técnico e dados estruturados que ajudam buscadores e assistentes de IA a entender, ranquear e citar suas páginas.",
    },
    deliverables: {
      en: [
        "Technical SEO audit and action plan",
        "Metadata, canonical URLs and sitemap setup",
        "JSON-LD structured data (schema)",
        "Redirects and content migration without losing rankings",
        "Search Console setup and reporting",
      ],
      "pt-br": [
        "Auditoria de SEO técnico e plano de ação",
        "Metadados, URLs canônicas e configuração de sitemap",
        "Dados estruturados JSON-LD (schema)",
        "Redirecionamentos e migração de conteúdo sem perder posições",
        "Configuração e relatórios do Search Console",
      ],
    },
    processNote: {
      en: "We begin with an audit, then I fix technical issues by impact, add structured data and track results in Search Console.",
      "pt-br":
        "Começamos com uma auditoria, depois corrijo os problemas técnicos por impacto, adiciono dados estruturados e acompanho os resultados no Search Console.",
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
      en: "Modern web apps and sites built with React, Next.js, Astro and TypeScript, with fast rendering, clean architecture and SEO in mind.",
      "pt-br":
        "Aplicações e sites modernos com React, Next.js, Astro e TypeScript, com renderização rápida, arquitetura limpa e foco em SEO.",
    },
    deliverables: {
      en: [
        "React, Next.js and Astro sites and web apps",
        "Type-safe code with TypeScript",
        "Component libraries and design system implementation",
        "Server-side rendering or static generation, plus API and CMS integrations",
        "Deployment setup with GitHub and CI/CD",
      ],
      "pt-br": [
        "Sites e aplicações web com React, Next.js e Astro",
        "Código tipado com TypeScript",
        "Bibliotecas de componentes e implementação de design system",
        "Renderização no servidor ou geração estática, mais integrações com APIs e CMS",
        "Configuração de deploy com GitHub e CI/CD",
      ],
    },
    processNote: {
      en: "We define the architecture together, I build in short steps with previews on a staging URL, then deploy and hand over the repository.",
      "pt-br":
        "Definimos a arquitetura juntos, desenvolvo em etapas curtas com prévias em um endereço de testes, publico e entrego o repositório.",
    },
  },
  {
    id: "analytics-tagging",
    shape: "tracking",
    title: {
      en: "Analytics & Tagging",
      "pt-br": "Analytics e Tagging",
    },
    description: {
      en: "Reliable tracking with GA4 and Google Tag Manager, so you can see what drives leads and sales.",
      "pt-br":
        "Rastreamento confiável com GA4 e Google Tag Manager, para você ver o que gera leads e vendas.",
    },
    deliverables: {
      en: [
        "Tracking plan and event setup in GA4",
        "Google Tag Manager container and tags",
        "Conversion tracking for forms, calls and WhatsApp clicks",
        "Marketing integrations (Meta, Google Ads, HubSpot)",
        "Dashboards and a short handoff guide",
      ],
      "pt-br": [
        "Plano de rastreamento e eventos no GA4",
        "Contêiner e tags no Google Tag Manager",
        "Rastreamento de conversões em formulários, ligações e cliques no WhatsApp",
        "Integrações de marketing (Meta, Google Ads, HubSpot)",
        "Dashboards e um guia curto de entrega",
      ],
    },
    processNote: {
      en: "We agree on what to measure, I set up and test every tag, and I confirm the data is clean before handoff.",
      "pt-br":
        "Definimos o que medir, configuro e testo cada tag e confirmo que os dados estão limpos antes da entrega.",
    },
  },
  {
    id: "brand-identity",
    shape: "brand",
    title: {
      en: "Brand Identity",
      "pt-br": "Identidade Visual",
    },
    description: {
      en: "Brand identities built from scratch: logo, colors, typography and tone of voice, so your business looks and sounds consistent everywhere.",
      "pt-br":
        "Identidades visuais criadas do zero: logo, cores, tipografia e tom de voz, para o seu negócio ter uma imagem consistente em todos os canais.",
    },
    deliverables: {
      en: [
        "Logo design with variations (horizontal, icon, monochrome)",
        "Color palette with usage rules",
        "Typography selection and hierarchy",
        "Brand tone of voice and messaging guidelines",
        "Brand guide (PDF) with files ready to use",
      ],
      "pt-br": [
        "Criação de logo com variações (horizontal, ícone, monocromática)",
        "Paleta de cores com regras de uso",
        "Seleção de tipografia e hierarquia",
        "Tom de voz e diretrizes de comunicação da marca",
        "Guia de marca (PDF) com arquivos prontos para uso",
      ],
    },
    processNote: {
      en: "It starts with your business, audience and goals. I present concepts, refine the one you choose and deliver a complete brand guide.",
      "pt-br":
        "Tudo começa pelo seu negócio, público e objetivos. Apresento conceitos, refino o escolhido e entrego um guia de marca completo.",
    },
  },
  {
    id: "ai-automation",
    shape: "ai",
    title: {
      en: "AI & Automation",
      "pt-br": "IA e Automação",
    },
    description: {
      en: "AI agents and automations that secure, monitor and support your website, so problems are caught early and routine work runs on its own.",
      "pt-br":
        "Agentes de IA e automações que protegem, monitoram e dão suporte ao seu site, para que problemas sejam detectados cedo e o trabalho de rotina rode sozinho.",
    },
    deliverables: {
      en: [
        "Security automation: automated backups, updates, malware scans and login protection",
        "Uptime, performance and error monitoring with instant alerts (email or WhatsApp)",
        "Agentic AI workflows that triage issues, check logs and suggest fixes for approval",
        "AI assistants and chatbots trained on your content to support visitors and your team",
        "Automations between forms, CRM (HubSpot), email and WhatsApp",
      ],
      "pt-br": [
        "Automação de segurança: backups automáticos, atualizações, varreduras de malware e proteção de login",
        "Monitoramento de disponibilidade, desempenho e erros com alertas imediatos (e-mail ou WhatsApp)",
        "Fluxos de Agentic AI que triam problemas, analisam logs e sugerem correções para aprovação",
        "Assistentes e chatbots de IA treinados no seu conteúdo para apoiar visitantes e sua equipe",
        "Automações entre formulários, CRM (HubSpot), e-mail e WhatsApp",
      ],
    },
    processNote: {
      en: "I review your site's risks, set up the automations and alerts, and test them with real scenarios. A person approves any change before it goes live.",
      "pt-br":
        "Analiso os riscos do seu site, configuro as automações e alertas e testo com cenários reais. Uma pessoa aprova qualquer mudança antes de ir ao ar.",
    },
  },
  {
    id: "headless-wordpress",
    shape: "headless",
    title: {
      en: "Headless WordPress",
      "pt-br": "WordPress Headless",
    },
    description: {
      en: "WordPress as a content backend with a fast Next.js or Astro frontend, so editors keep a familiar dashboard and visitors get a faster site.",
      "pt-br":
        "WordPress como backend de conteúdo com um frontend rápido em Next.js ou Astro, para os editores manterem o painel que já conhecem e os visitantes terem um site mais rápido.",
    },
    deliverables: {
      en: [
        "Headless architecture planning (WordPress with Next.js or Astro)",
        "Content models with custom post types and ACF",
        "REST API or WPGraphQL setup",
        "Frontend with server-side rendering or static generation, built for SEO",
        "Previews, deployment and editor training",
      ],
      "pt-br": [
        "Planejamento de arquitetura headless (WordPress com Next.js ou Astro)",
        "Modelos de conteúdo com custom post types e ACF",
        "Configuração de REST API ou WPGraphQL",
        "Frontend com renderização no servidor ou geração estática, pensado para SEO",
        "Prévias, deploy e treinamento para editores",
      ],
    },
    processNote: {
      en: "We start by deciding whether headless is the right fit. Then I model your content, build the API and the frontend, and launch with your editors trained and ready.",
      "pt-br":
        "Começamos decidindo se o modelo headless é a melhor escolha. Depois modelo seu conteúdo, construo a API e o frontend, publico e treino seus editores.",
    },
  },
];

export function getServices(lang: Lang = defaultLang): Service[] {
  return localizedServices.map((s) => ({
    id: s.id,
    slug: getServiceSlug(s.id, lang),
    shape: s.shape,
    title: s.title[lang] ?? s.title[defaultLang],
    description: s.description[lang] ?? s.description[defaultLang],
    href: getLocalizedPath(`/services/${s.id}`, lang),
    deliverables: s.deliverables[lang] ?? s.deliverables[defaultLang],
    processNote: s.processNote[lang] ?? s.processNote[defaultLang],
  }));
}
