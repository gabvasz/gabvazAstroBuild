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
    "hero.link.about": "about me",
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

    "listening.kicker": "last 7 days · last.fm",
    "listening.heading": "what i've been listening to",
    "listening.intro1":
      "music plays a very important role in my life. the artists i like and the songs are a big part of who i am. music follows my thoughts, reflections, and sometimes even my mood for the day.",
    "listening.intro2":
      "and i thought it'd be a good icebreaker, so here are my top 5 most played albums from the last 7 days.",
    "listening.regionLabel": "Most played albums in the last 7 days",
    "listening.profileLink": "View Last.fm profile",
    "listening.coverAlt": "Album cover for",
    "listening.by": "by",
    "listening.playSingular": "play",
    "listening.playPlural": "plays",
    "listening.empty": "No albums recorded in the last 7 days yet — play a track on Spotify to kick it off.",
    "listening.unavailable": "Couldn't load recent albums right now.",
    "listening.notFound":
      "ListenBrainz user not found — set PUBLIC_LISTENBRAINZ_USERNAME in gabVazAstro/.env to your ListenBrainz username.",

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
    "about.kicker": "behind the work",
    "about.heading": "about me",
    "about.learnMore": "Learn more",
    "about.photoAlt": "Portrait of Gabriel Vaz with the city skyline in the background",
    "about.lead":
      "Advertising grad turned designer who moved into tech — building fast, accessible websites optimized to rank.",
    "about.subtitle":
      "advertising grad turned designer who moved into tech, curious and self-taught.",
    "about.bio.agency":
      "Years of working in advertising agencies taught me how to unify communication, design, and technology. I sharpened my eye to deliver detailed experiences — optimized to rank, accessible, and fast.",
    "about.bio.summary":
      "Below is a summary of my professional journey and the courses I completed over the years.",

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
    "contact.description":
      "Get in touch with Gab Vaz via LinkedIn, WhatsApp, or email to talk about websites, WordPress, front-end development, or collaborations.",
    "contact.heading": "hey, let's connect. send a pv",
    "contact.linkedin": "LinkedIn",
    "contact.whatsapp": "WhatsApp",
    "contact.email": "Email",
    "contact.cvDownload": "Download CV",
    "contact.exploreLabel": "Explore more pages",
    "contact.projectsCard.title": "Projects",
    "contact.projectsCard.body":
      "Selected client websites, custom WordPress implementations, and plugins.",
    "contact.projectsCard.cta": "Explore projects",
    "contact.aboutCard.title": "About",
    "contact.aboutCard.body":
      "Advertising grad turned designer who moved into tech — my background, skills, and timeline.",
    "contact.aboutCard.cta": "More about me",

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
    "hero.link.about": "sobre mim",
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

    "listening.kicker": "últimos 7 dias · last.fm",
    "listening.heading": "o que tenho ouvido",
    "listening.intro1":
      "música tem um papel muito importante na minha vida. os artistas que gosto e as músicas são grande parte de quem eu sou. as músicas acompanham meus pensamentos, reflexões, e até, às vezes, meu humor no dia.",
    "listening.intro2":
      "e pensei que seria um bom quebra-gelo, então aqui estão meus top 5 álbuns mais ouvidos nos últimos 7 dias.",
    "listening.regionLabel": "Álbuns mais ouvidos nos últimos 7 dias",
    "listening.profileLink": "Ver perfil no Last.fm",
    "listening.coverAlt": "Capa do álbum",
    "listening.by": "de",
    "listening.playSingular": "play",
    "listening.playPlural": "plays",
    "listening.empty": "Nenhum álbum registrado nos últimos 7 dias ainda — dê play no Spotify para começar.",
    "listening.unavailable": "Não foi possível carregar os álbuns recentes agora.",
    "listening.notFound":
      "Usuário do ListenBrainz não encontrado — defina PUBLIC_LISTENBRAINZ_USERNAME em gabVazAstro/.env com seu usuário do ListenBrainz.",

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
    "about.kicker": "quem está por trás",
    "about.heading": "sobre mim",
    "about.learnMore": "Saiba mais",
    "about.photoAlt": "Retrato de Gabriel Vaz com o horizonte da cidade ao fundo",
    "about.lead":
      "Publicitário que virou designer e migrou para tecnologia — entregando sites detalhados, rápidos, acessíveis e otimizados para ranquear.",
    "about.subtitle":
      "publicitário que virou designer e migrou para tecnologia, curioso e auto-didata.",
    "about.bio.agency":
      "Alguns anos de agência de publicidade me ensinaram a unificar comunicação, design e tecnologia. Afiei o olhar para entregar uma experiência detalhada, otimizada para ranquear, com acessibilidade e velocidade.",
    "about.bio.summary":
      "Abaixo um resumo da minha trajetória profissional e os cursos que fiz durante esses anos.",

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
    "contact.description":
      "Entre em contato com Gab Vaz pelo LinkedIn, WhatsApp ou e-mail para conversar sobre sites, WordPress, front-end ou parcerias.",
    "contact.heading": "oi, vamos nos conectar. manda um pv",
    "contact.linkedin": "LinkedIn",
    "contact.whatsapp": "WhatsApp",
    "contact.email": "E-mail",
    "contact.cvDownload": "Baixar CV",
    "contact.exploreLabel": "Explorar outras páginas",
    "contact.projectsCard.title": "Projetos",
    "contact.projectsCard.body":
      "Sites selecionados para clientes, projetos WordPress sob medida e plugins.",
    "contact.projectsCard.cta": "Ver projetos",
    "contact.aboutCard.title": "Sobre",
    "contact.aboutCard.body":
      "Publicitário que virou designer e migrou para tecnologia — minha trajetória, skills e currículo.",
    "contact.aboutCard.cta": "Sobre mim",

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