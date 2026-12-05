import { translateRoutePath } from "./routes";

export const languages = {
  en: "English",
  "pt-br": "Português (Brasil)",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ui = {
  en: {
    "site.name": "Gab Vaz",
    "site.title": "Gab Vaz – Web Developer & Designer",
    "site.description":
      "Gab Vaz is a web developer and designer who builds fast, responsive websites that rank on Google and turn visitors into customers. See my work.",
    "nav.label": "Main navigation",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "toggle.theme": "Toggle light/dark theme",
    "toggle.lang": "Switch to Portuguese (Brazil)",
    "toggle.menu": "Toggle navigation menu",

    "hero.greeting": "hey i'm gab vaz",
    "hero.title": "i build websites",
    "hero.titlePrefix": "i",
    "hero.titleSuffix": "websites",
    "hero.subtitle": "fast, responsive sites that rank and convert",
    "hero.navLabel": "Page sections",
    "hero.link.services": "explore my services",
    "hero.link.work": "explore my selected works",
    "hero.link.interests": "ramblings and interests",
    "hero.link.testimonials": "what clients say",

    "services.heading": "services",
    "services.cta": "Let's talk",
    "services.learnMore": "Learn more",
    "services.regionLabel": "Services showcase",
    "services.stepsLabel": "Select a service",
    "services.backToServices": "← Back to services",
    "services.detail.overviewTitle": "What's included",
    "services.detail.processTitle": "How we work",
    "services.detail.otherServices": "Other services",
    "services.detail.notice":
      "Placeholder service details — ready for your final scope, examples, and deliverables.",

    "testimonials.heading": "testimonials",
    "testimonials.kicker": "client feedback",
    "testimonials.regionLabel": "Client testimonials",

    "home.work.heading": "latest work",
    "home.work.cardTitle": "Selected project placeholder",
    "home.work.cardBody": "Placeholder card for featured client work and case studies.",
    "home.work.tag": "Case study",
    "home.work.statLabel": "Placeholder metric highlight",
    "home.work.priceLabel": "Project investment",
    "home.work.priceAmount": "R$ 635 to R$ 750",
    "home.work.priceNote": "One-time development fee, separate from monthly maintenance.",
    "work.heading": "selected projects",
    "work.viewCase": "View case study",
    "work.visitSite": "Visit website",
    "work.viewDetails": "View details",
    "work.pauseMedia": "Pause previews",
    "work.playMedia": "Play previews",

    "home.interests.notice":
      "Placeholder section for notes, experiments, and current interests.",
    "home.status.success": "Available",
    "home.status.warning": "In progress",
    "home.status.error": "Archived",
    "home.status.info": "Draft",

    "about.title": "About | Gab Vaz",
    "about.heading": "about me",
    "about.lead":
      "Placeholder introduction for background, experience, and approach to building for the web.",
    "about.card1.title": "Background",
    "about.card1.body":
      "Placeholder copy describing web development experience across WordPress, Astro, and React.",
    "about.card2.title": "How I work",
    "about.card2.body":
      "Placeholder copy outlining discovery, design collaboration, performance, and maintainability.",
    "about.notice": "This page is a placeholder ready for final bio content.",

    "projects.title": "Projects | Gab Vaz",
    "projects.heading": "projects",
    "projects.lead":
      "Selected client websites, custom WordPress implementations, and plugins.",
    "projects.backToProjects": "← Back to projects",
    "projects.detail.role": "Role",
    "projects.detail.overview": "Overview",
    "projects.detail.highlights": "What was built",
    "projects.detail.stack": "Stack & tools",
    "projects.detail.otherProjects": "Other projects",
    "projects.detail.cta": "Start a similar project",
    "projects.card1.title": "Project 01 — Placeholder",
    "projects.card1.body":
      "Short placeholder summary describing project goals, stack, and outcomes.",
    "projects.card1.tag": "WordPress",
    "projects.card2.title": "Project 02 — Placeholder",
    "projects.card2.body":
      "Short placeholder summary describing architecture, performance, and integrations.",
    "projects.card2.tag": "Astro",
    "projects.notice": "Project case studies will be added here soon.",

    "contact.title": "Contact | Gab Vaz",
    "contact.heading": "contact",
    "contact.lead":
      "Placeholder page for project inquiries, availability, and direct contact channels.",
    "contact.card1.title": "Project inquiries",
    "contact.card1.body":
      "Placeholder details for reaching out about new websites, audits, or ongoing support.",
    "contact.card2.title": "Availability",
    "contact.card2.body":
      "Placeholder note with typical response times and preferred communication channels.",
    "contact.notice": "Contact form or direct email/WhatsApp links can be added here.",

    "footer.label": "Footer navigation",
    "footer.note": "hey thanks for reaching this far. let's connect",

    "notFound.title": "Page not found | Gab Vaz",
    "notFound.heading": "404 — page not found",
    "notFound.body": "The URL you requested doesn't exist or may have moved.",
    "notFound.backHome": "← Back to home",
  },
  "pt-br": {
    "site.name": "Gab Vaz",
    "site.title": "Gab Vaz – Desenvolvedor e Designer Web",
    "site.description":
      "Gab Vaz é desenvolvedor e designer web e cria sites rápidos e responsivos que ranqueiam no Google e transformam visitantes em clientes. Veja meu trabalho.",
    "nav.label": "Navegação principal",
    "nav.home": "Início",
    "nav.about": "Sobre",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "toggle.theme": "Alternar tema claro/escuro",
    "toggle.lang": "Mudar para inglês",
    "toggle.menu": "Abrir ou fechar menu de navegação",

    "hero.greeting": "oi, eu sou gab vaz",
    "hero.title": "eu construo sites",
    "hero.titlePrefix": "eu",
    "hero.titleSuffix": "sites",
    "hero.subtitle": "sites rápidos e responsivos que ranqueiam e convertem",
    "hero.navLabel": "Seções da página",
    "hero.link.services": "explore meus serviços",
    "hero.link.work": "explore meus projetos selecionados",
    "hero.link.interests": "ideias e interesses",
    "hero.link.testimonials": "o que dizem os clientes",

    "services.heading": "serviços",
    "services.cta": "Vamos conversar",
    "services.learnMore": "Saiba mais",
    "services.regionLabel": "Vitrine de serviços",
    "services.stepsLabel": "Selecionar serviço",
    "services.backToServices": "← Voltar para serviços",
    "services.detail.overviewTitle": "O que está incluído",
    "services.detail.processTitle": "Como funciona",
    "services.detail.otherServices": "Outros serviços",
    "services.detail.notice":
      "Detalhes placeholder do serviço — prontos para receber escopo, exemplos e entregáveis finais.",

    "testimonials.heading": "depoimentos",
    "testimonials.kicker": "o que dizem",
    "testimonials.regionLabel": "Depoimentos de clientes",

    "home.work.heading": "últimos trabalhos",
    "home.work.cardTitle": "Projeto em destaque (placeholder)",
    "home.work.cardBody": "Cartão de exemplo para trabalhos recentes e estudos de caso.",
    "home.work.tag": "Estudo de caso",
    "home.work.statLabel": "Métrica de destaque (placeholder)",
    "home.work.priceLabel": "Valor do desenvolvimento",
    "home.work.priceAmount": "R$ 635 a R$ 750",
    "home.work.priceNote": "Valor único, separado da manutenção mensal.",

    "work.heading": "projetos selecionados",
    "work.viewCase": "Ver estudo de caso",
    "work.visitSite": "Visitar site",
    "work.viewDetails": "Ver detalhes",
    "work.pauseMedia": "Pausar prévias",
    "work.playMedia": "Reproduzir prévias",

    "home.interests.notice":
      "Seção placeholder para anotações, experimentos e interesses atuais.",
    "home.status.success": "Disponível",
    "home.status.warning": "Em andamento",
    "home.status.error": "Arquivado",
    "home.status.info": "Rascunho",

    "about.title": "Sobre | Gab Vaz",
    "about.heading": "sobre mim",
    "about.lead":
      "Introdução placeholder sobre trajetória, experiência e abordagem no desenvolvimento web.",
    "about.card1.title": "Trajetória",
    "about.card1.body":
      "Texto placeholder descrevendo experiência em desenvolvimento web com WordPress, Astro e React.",
    "about.card2.title": "Como trabalho",
    "about.card2.body":
      "Texto placeholder detalhando descoberta, colaboração com design, performance e manutenção.",
    "about.notice": "Esta página é um placeholder pronto para receber a biografia final.",

    "projects.title": "Projetos | Gab Vaz",
    "projects.heading": "projetos",
    "projects.lead":
      "Sites selecionados para clientes, projetos WordPress sob medida e plugins.",
    "projects.backToProjects": "← Voltar para projetos",
    "projects.detail.role": "Atuação",
    "projects.detail.overview": "Visão geral",
    "projects.detail.highlights": "O que foi desenvolvido",
    "projects.detail.stack": "Tecnologias",
    "projects.detail.otherProjects": "Outros projetos",
    "projects.detail.cta": "Iniciar um projeto parecido",
    "projects.card1.title": "Projeto 01 — Placeholder",
    "projects.card1.body":
      "Resumo placeholder descrevendo objetivos do projeto, stack e resultados.",
    "projects.card1.tag": "WordPress",
    "projects.card2.title": "Projeto 02 — Placeholder",
    "projects.card2.body":
      "Resumo placeholder descrevendo arquitetura, performance e integrações.",
    "projects.card2.tag": "Astro",
    "projects.notice": "Os estudos de caso dos projetos serão adicionados aqui em breve.",

    "contact.title": "Contato | Gab Vaz",
    "contact.heading": "contato",
    "contact.lead":
      "Página placeholder para solicitações de projetos, disponibilidade e canais de contato.",
    "contact.card1.title": "Novos projetos",
    "contact.card1.body":
      "Informações placeholder para entrar em contato sobre novos sites, auditorias ou suporte contínuo.",
    "contact.card2.title": "Disponibilidade",
    "contact.card2.body":
      "Nota placeholder com prazos médios de resposta e canais preferenciais de contato.",
    "contact.notice": "Formulário de contato ou links diretos de e-mail/WhatsApp podem entrar aqui.",

    "footer.label": "Navegação do rodapé",
    "footer.note": "obg por ler até o final... me add, fala cmg",

    "notFound.title": "Página não encontrada | Gab Vaz",
    "notFound.heading": "404 — página não encontrada",
    "notFound.body": "A URL acessada não existe ou pode ter sido movida.",
    "notFound.backHome": "← Voltar para o início",
  },
} as const;

export const heroTitleWords: Record<Lang, string[]> = {
  en: ["build", "design", "develop", "maintain", "optimize"],
  "pt-br": ["construo", "desenho", "desenvolvo", "dou suporte a", "otimizo"],
};

export type UiKey = keyof (typeof ui)["en"];

/** Reads the language from the first URL segment: /pt-br/sobre -> "pt-br". */
export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split("/");
  const lower = segment?.toLowerCase();
  return lower && lower in ui ? (lower as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** "/about" + "pt-br" -> "/pt-br/sobre". The default language has no prefix. */
export function getLocalizedPath(path: string, lang: Lang): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const clean = normalized.replace(/^\/pt-br(?=\/|$)/i, "") || "/";
  return translateRoutePath(clean, lang);
}

/** Same page, other language (translating directory & item slugs). Used by the language toggle. */
export function switchLangPath(url: URL, target: Lang): string {
  const current = getLangFromUrl(url);
  let path = url.pathname;
  if (current !== defaultLang) {
    path = path.replace(new RegExp(`^/${current}(?=/|$)`, "i"), "") || "/";
  }
  return translateRoutePath(path, target);
}