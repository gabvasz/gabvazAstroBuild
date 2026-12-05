import { defaultLang, getLocalizedPath, type Lang } from "../i18n/ui";

export type ProjectMedia = {
  type: "video" | "image";
  src: string;
  webm?: string;
  poster: string;
  posterFallback?: string;
  alt: string;
  width: number;
  height: number;
};

type LocalizedProjectMedia = Omit<ProjectMedia, "alt"> & {
  alt: Record<Lang, string>;
};

export type ProjectHighlight = {
  label?: string;
  text: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  role: string;
  overview?: string;
  highlights: ProjectHighlight[];
  media: ProjectMedia;
  href: string;
  liveUrl?: string;
  tags: string[];
};

type LocalizedProject = {
  id: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  role: Record<Lang, string>;
  overview?: Record<Lang, string>;
  highlights: Record<Lang, ProjectHighlight[]>;
  media: LocalizedProjectMedia;
  url?: string;
  tags: string[];
};

const localizedProjects: LocalizedProject[] = [
  {
    id: "vellum-inc",
    title: {
      en: "Vellum Inc.",
      "pt-br": "Vellum Inc.",
    },
    description: {
      en: "Figma layout built in WordPress, Elementor and ACF Pro.",
      "pt-br": "Layout do Figma em WordPress, Elementor e ACF Pro.",
    },
    role: {
      en: "WordPress Implementation",
      "pt-br": "Implementação WordPress",
    },
    overview: {
      en: "Vellum worked with an agency on the design, and I owned the entire technical build in WordPress. I turned the Figma layout into a robust, flexible site that Vellum's team can manage without technical knowledge.",
      "pt-br":
        "A Vellum trabalhou com uma agência no design, e eu fui responsável por toda a implementação técnica em WordPress. Transformei o layout do Figma em um site robusto e flexível, que a equipe da Vellum gerencia sem conhecimento técnico.",
    },
    highlights: {
      en: [
        {
          label: "Design to WordPress",
          text: "I implemented the agency's Figma layout faithfully, keeping its visual identity and usability.",
        },
        {
          label: "Elementor and ACF Pro",
          text: "I built the pages in Elementor and used ACF Pro to create custom fields and a content structure that fits Vellum's portfolio. The team can add, edit and organize new developments on its own.",
        },
        {
          label: "Performance and responsiveness",
          text: "I focused on speed, SEO and security, and on a consistent experience on every device.",
        },
        {
          label: "Result",
          text: "A modern, responsive, intuitive site. Vellum manages its property portfolio, publishes new developments and updates information without constant technical support.",
        },
      ],
      "pt-br": [
        {
          label: "Do design ao WordPress",
          text: "Implementei fielmente o layout da agência, mantendo sua identidade visual e usabilidade.",
        },
        {
          label: "Elementor e ACF Pro",
          text: "Montei as páginas no Elementor e usei o ACF Pro para criar campos personalizados e uma estrutura de conteúdo sob medida para o portfólio da Vellum. A equipe cadastra, edita e organiza os empreendimentos sozinha.",
        },
        {
          label: "Performance e responsividade",
          text: "Foquei em velocidade, SEO e segurança, e em uma experiência consistente em qualquer dispositivo.",
        },
        {
          label: "Resultado",
          text: "Um site moderno, responsivo e intuitivo. A Vellum gerencia seu portfólio de imóveis, publica novos empreendimentos e atualiza informações sem depender de suporte técnico constante.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/vellum-inc.mp4",
      webm: "/projects/vellum-inc.webm",
      poster: "/projects/vellum-inc-poster.webp",
      posterFallback: "/projects/vellum-inc-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "Vellum Inc. mobile homepage showcasing the Residencial Estação 44 real estate development",
        "pt-br":
          "Página inicial mobile da Vellum Inc. destacando o empreendimento Residencial Estação 44",
      },
    },
    url: "https://vellumci.com.br/",
    tags: ["Figma", "WordPress", "Elementor", "ACF Pro"],
  },
  {
    id: "hospital-otorrinos",
    title: {
      en: "Hospital Otorrinos",
      "pt-br": "Hospital Otorrinos",
    },
    description: {
      en: "Hospital site designed in Figma, built in WordPress.",
      "pt-br": "Site de hospital: design no Figma, feito em WordPress.",
    },
    role: {
      en: "Design & WordPress Development",
      "pt-br": "Design & Desenvolvimento WordPress",
    },
    overview: {
      en: "I designed and built the new Hospital Otorrinos Curitiba website from start to finish. The goal was a modern, intuitive and efficient experience for both patients and hospital staff.",
      "pt-br":
        "Projetei e desenvolvi, do início ao fim, o novo site do Hospital Otorrinos Curitiba. O objetivo era uma experiência moderna, intuitiva e eficiente, tanto para pacientes quanto para a equipe do hospital.",
    },
    highlights: {
      en: [
        {
          label: "Research and planning",
          text: "I gathered references and studied the audience's needs, putting accessibility, clear information and easy appointment scheduling first.",
        },
        {
          label: "Design",
          text: "I designed the full responsive layout in Figma, with a clean, welcoming interface that fits the hospital's identity.",
        },
        {
          label: "Development",
          text: "I built the pages in Elementor on WordPress. The hospital team can update information, publish news and manage appointments on its own.",
        },
        {
          label: "Optimization",
          text: "I tested performance, accessibility and responsiveness to deliver fast loading and smooth navigation.",
        },
      ],
      "pt-br": [
        {
          label: "Pesquisa e planejamento",
          text: "Reuni referências e estudei as necessidades do público, priorizando acessibilidade, informação clara e facilidade para agendar consultas.",
        },
        {
          label: "Design",
          text: "Desenhei todo o layout responsivo no Figma, com uma interface limpa e acolhedora, alinhada à identidade do hospital.",
        },
        {
          label: "Desenvolvimento",
          text: "Construí as páginas no Elementor, sobre o WordPress. A equipe do hospital atualiza informações, publica notícias e gerencia agendamentos sozinha.",
        },
        {
          label: "Otimização",
          text: "Testei desempenho, acessibilidade e responsividade para garantir carregamento rápido e navegação fluida.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/hospital-otorrinos.mp4",
      webm: "/projects/hospital-otorrinos.webm",
      poster: "/projects/hospital-otorrinos-poster.webp",
      posterFallback: "/projects/hospital-otorrinos-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "Hospital Otorrinos Curitiba mobile homepage with ENT care overview and appointment booking buttons",
        "pt-br":
          "Página inicial mobile do Hospital Otorrinos Curitiba com resumo de atendimento e botões de agendamento",
      },
    },
    url: "https://otorrinoscuritiba.com.br/",
    tags: ["Figma", "WordPress", "Elementor"],
  },
  {
    id: "bom-pastor-ong",
    title: {
      en: "Bom Pastor ONG",
      "pt-br": "Bom Pastor ONG",
    },
    description: {
      en: "NGO site in Figma, Bootstrap, SASS and WordPress.",
      "pt-br": "Site de ONG com Figma, Bootstrap, SASS e WordPress.",
    },
    role: {
      en: "Design & WordPress Development",
      "pt-br": "Design & Desenvolvimento WordPress",
    },
    overview: {
      en: "I was responsible for developing the new institutional website for the ONG Bom Pastor, focusing on clear communication, good usability and easy updates by the team. The work was split into four stages.",
      "pt-br":
        "Fui responsável pelo desenvolvimento do novo site institucional da ONG Bom Pastor, com foco em clareza de comunicação, boa usabilidade e facilidade de atualização pela equipe. O trabalho foi dividido em quatro etapas.",
    },
    highlights: {
      en: [
        {
          label: "Research and references",
          text: "I analyzed third-sector organization websites and the NGO's needs to define a welcoming visual identity and straightforward navigation.",
        },
        {
          label: "Design",
          text: "I created the layout in Figma, with wireframes and prototypes, prioritizing an accessible interface that is responsive on any device.",
        },
        {
          label: "Development",
          text: "I used Bootstrap, SASS and HTML to customize the look and keep the code flexible. I implemented everything in WordPress with custom templates and ACF custom fields, so the team can manage content on its own.",
        },
        {
          label: "Refinement",
          text: "I tested responsiveness, performance and accessibility, and made adjustments to ensure fast loading and good cross-browser compatibility.",
        },
        {
          label: "Result",
          text: "A modern, responsive institutional website that is easy to manage.",
        },
      ],
      "pt-br": [
        {
          label: "Pesquisa e referências",
          text: "Analisei sites de organizações do terceiro setor e as necessidades da ONG, para definir uma identidade visual acolhedora e uma navegação objetiva.",
        },
        {
          label: "Design",
          text: "Criei o layout no Figma, com wireframes e protótipos, priorizando uma interface acessível e responsiva em qualquer dispositivo.",
        },
        {
          label: "Desenvolvimento",
          text: "Usei Bootstrap, SASS e HTML para personalizar o visual e manter o código flexível. Implementei tudo em WordPress com templates customizados e campos personalizados com ACF, para a equipe gerenciar o conteúdo com autonomia.",
        },
        {
          label: "Refinamento",
          text: "Testei responsividade, desempenho e acessibilidade, e fiz ajustes para garantir carregamento rápido e boa compatibilidade entre navegadores.",
        },
        {
          label: "Resultado",
          text: "Um site institucional moderno, responsivo e fácil de gerenciar.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/bom-pastor-ong.mp4",
      webm: "/projects/bom-pastor-ong.webm",
      poster: "/projects/bom-pastor-ong-poster.webp",
      posterFallback: "/projects/bom-pastor-ong-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "Instituto Bom Pastor mobile homepage featuring social projects banner and donation QR code",
        "pt-br":
          "Página inicial mobile do Instituto Bom Pastor com banner de projetos sociais e QR code de doação",
      },
    },
    url: "https://bompastor.org.br/",
    tags: ["Figma", "HTML", "SASS", "Bootstrap", "WordPress", "ACF"],
  },
  {
    id: "acp",
    title: {
      en: "ACP",
      "pt-br": "ACP",
    },
    description: {
      en: "Full redesign in Figma, built with SASS and WordPress.",
      "pt-br": "Redesenho no Figma, feito com SASS e WordPress.",
    },
    role: {
      en: "Design & WordPress Engineering",
      "pt-br": "Design & Engenharia WordPress",
    },
    overview: {
      en: "I took part in the complete redesign of the ACP website, prioritizing high performance, excellent usability and easy management for the internal team. The project was planned and carried out in four stages.",
      "pt-br":
        "Participei do redesenho completo do site da ACP, priorizando alta performance, excelente usabilidade e facilidade de gerenciamento para a equipe interna. O projeto foi planejado e executado em quatro etapas.",
    },
    highlights: {
      en: [
        {
          label: "Gathering references",
          text: "I researched visual and functional references, analyzing design trends, industry benchmarks and ACP's specific needs.",
        },
        {
          label: "Design",
          text: "I used Figma to create the layout, with wireframes and interactive prototypes, and built an intuitive, accessible interface that is responsive on any device.",
        },
        {
          label: "Writing and customizing the code",
          text: "I used Bootstrap 5.3 with SASS to customize the visual identity and keep the code flexible. I implemented everything in WordPress, with PHP for custom templates, to optimize performance and make content management easier for the ACP team.",
        },
        {
          label: "Refinement",
          text: "I tested responsiveness, performance and accessibility, and made adjustments for fast loading, smooth navigation and cross-browser and cross-device compatibility.",
        },
        {
          label: "Result",
          text: "A modern, solid, fully responsive website that is easy to manage.",
        },
      ],
      "pt-br": [
        {
          label: "Busca de referências",
          text: "Pesquisei referências visuais e funcionais, analisando tendências de design, benchmarks do setor e as necessidades específicas da ACP.",
        },
        {
          label: "Criação do design",
          text: "Usei o Figma para criar o layout, com wireframes e protótipos interativos, e desenvolvi uma interface intuitiva, acessível e responsiva em qualquer dispositivo.",
        },
        {
          label: "Escrita e personalização do código",
          text: "Usei Bootstrap 5.3 com SASS para personalizar a identidade visual e manter o código flexível. Implementei tudo em WordPress, com PHP em templates customizados, para otimizar a performance e facilitar a gestão de conteúdo pela equipe da ACP.",
        },
        {
          label: "Refinamento",
          text: "Testei responsividade, desempenho e acessibilidade, e fiz ajustes para garantir carregamento rápido, navegação fluida e compatibilidade entre navegadores e dispositivos.",
        },
        {
          label: "Resultado",
          text: "Um site moderno, sólido, totalmente responsivo e fácil de gerenciar.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/acp-curitiba.mp4",
      webm: "/projects/acp-curitiba.webm",
      poster: "/projects/acp-curitiba-poster.webp",
      posterFallback: "/projects/acp-curitiba-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "ACP mobile homepage highlighting community social projects and program tabs",
        "pt-br":
          "Página inicial mobile da ACP destacando projetos sociais comunitários e abas de programas",
      },
    },
    url: "https://acpcuritiba.org.br/",
    tags: ["Figma", "HTML", "SASS", "Bootstrap 5.3", "WordPress", "PHP", "ACF"],
  },
  {
    id: "fulcrum-digital",
    title: {
      en: "Fulcrum Digital",
      "pt-br": "Fulcrum Digital",
    },
    description: {
      en: "WordPress templates, HubSpot via RSS, SEO and schema.",
      "pt-br": "Templates WordPress, HubSpot via RSS, SEO e schema.",
    },
    role: {
      en: "Web Specialist",
      "pt-br": "Web Specialist",
    },
    highlights: {
      en: [
        {
          text: "Launched the new site in 2026 with the full content library migrated and no security incidents or lost content, then kept maintaining it.",
        },
        {
          text: "Built reusable templates and archive pages (case studies, events, glossary, blogs, infographics, whitepapers and more) with search, filters and sorting.",
        },
        {
          text: "Applied structured data (JSON-LD) and SEO and AI-search optimization across the site.",
        },
        {
          text: "Built an Aggregator plugin that brings HubSpot content into WordPress through RSS.",
        },
        {
          text: "Improved HubSpot forms to make them faster and more reliable.",
        },
      ],
      "pt-br": [
        {
          text: "Lancei o novo site em 2026 com toda a biblioteca de conteúdo migrada, sem incidentes de segurança nem perda de conteúdo, e continuei a manutenção.",
        },
        {
          text: "Criei templates reutilizáveis e páginas de arquivo (estudos de caso, eventos, glossário, blogs, infográficos, whitepapers e mais) com busca, filtros e ordenação.",
        },
        {
          text: "Apliquei dados estruturados (JSON-LD) e otimização de SEO e de busca por IA em todo o site.",
        },
        {
          text: "Criei um plugin Aggregator que traz o conteúdo do HubSpot para o WordPress via RSS.",
        },
        {
          text: "Melhorei os formulários do HubSpot para ficarem mais rápidos e confiáveis.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/fulcrum-digital.mp4",
      webm: "/projects/fulcrum-digital.webm",
      poster: "/projects/fulcrum-digital-poster.webp",
      posterFallback: "/projects/fulcrum-digital-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "Fulcrum Digital mobile homepage with Enterprise AI at Scale hero and industry filters",
        "pt-br":
          "Página inicial mobile da Fulcrum Digital com destaque para Enterprise AI at Scale e filtros por setor",
      },
    },
    url: "https://fulcrumdigital.com",
    tags: [
      "WordPress",
      "Gutenberg (patterns)",
      "PHP",
      "Elementor (forms)",
      "HubSpot",
      "GA4",
      "GitHub",
    ],
  },
  {
    id: "map-offices",
    title: {
      en: "Offices Map",
      "pt-br": "Mapa de Escritórios",
    },
    description: {
      en: "Custom plugin: Leaflet office map with opt-in geolocation.",
      "pt-br": "Plugin próprio: mapa Leaflet de escritórios via ACF.",
    },
    role: {
      en: "Custom WordPress Plugin",
      "pt-br": "Plugin WordPress Sob Medida",
    },
    overview: {
      en: "I built a WordPress plugin that renders an interactive map of office locations managed in ACF. Visitors can pick an office or opt in to browser geolocation to find the nearest one. It uses no IP geolocation or external geo APIs, renders a server-side office list for SEO and accessibility, includes an admin diagnostics screen, and loads Leaflet locally with a cached REST endpoint.",
      "pt-br":
        "Criei um plugin WordPress que mostra um mapa interativo de escritórios, com os dados cadastrados no ACF. O visitante pode escolher o escritório manualmente ou usar a localização do navegador, só depois de clicar, para ver o mais próximo.",
    },
    highlights: {
      en: [
        {
          label: "Data",
          text: "Reads office locations from a custom ACF post type or an options page repeater, validating fields and coordinates.",
        },
        {
          label: "Privacy",
          text: 'Uses no IP geolocation, external geo APIs or location cookies. Browser coordinates stay on the device and are never sent to the server, with an optional "Load map" click-to-load gate.',
        },
        {
          label: "SEO & accessibility",
          text: "The office list is server-rendered, works without JavaScript and outputs LocalBusiness JSON-LD structured data.",
        },
        {
          label: "Performance",
          text: "Leaflet is served locally and the public REST API endpoint uses caching.",
        },
        {
          label: "Security",
          text: "Map popups are assembled with DOM nodes and textContent, preventing stored XSS.",
        },
        {
          label: "Administration",
          text: "A diagnostics screen highlights invalid records, duplicate addresses, cache status and links to verify every pin.",
        },
      ],
      "pt-br": [
        {
          label: "Dados",
          text: "lê os escritórios de um post type personalizado do ACF ou de um repetidor na página de opções, com validação dos campos e das coordenadas.",
        },
        {
          label: "Privacidade",
          text: 'não usa geolocalização por IP, APIs externas nem cookies de localização. As coordenadas do navegador ficam no dispositivo e nunca são enviadas ao servidor. Um modo opcional bloqueia qualquer requisição de mapa até o clique em "Load map".',
        },
        {
          label: "SEO e acessibilidade",
          text: "a lista de escritórios é renderizada no servidor, funciona sem JavaScript e gera JSON-LD LocalBusiness.",
        },
        {
          label: "Performance",
          text: "o Leaflet é servido localmente, e a REST API pública usa cache.",
        },
        {
          label: "Segurança",
          text: "os popups são montados com nós DOM e textContent, o que evita XSS armazenado.",
        },
        {
          label: "Administração",
          text: "uma tela de diagnóstico mostra registros inválidos, endereços duplicados, estado do cache e links para verificar cada pino.",
        },
      ],
    },
    media: {
      type: "video",
      src: "/projects/fulcrum-digital-map.mp4",
      webm: "/projects/fulcrum-digital-map.webm",
      poster: "/projects/fulcrum-digital-map-poster.webp",
      posterFallback: "/projects/fulcrum-digital-map-poster.jpg",
      width: 440,
      height: 600,
      alt: {
        en: "Interactive global offices map plugin with nearest-office selector and world map markers",
        "pt-br":
          "Plugin de mapa interativo de escritórios globais com seletor de unidade mais próxima e marcadores no mapa",
      },
    },
    tags: ["WordPress", "ACF", "PHP", "JavaScript", "Leaflet", "REST API"],
  },
];

export function getProjects(lang: Lang = defaultLang): Project[] {
  return localizedProjects.map((p) => ({
    id: p.id,
    title: p.title[lang] ?? p.title[defaultLang],
    description: p.description[lang] ?? p.description[defaultLang],
    role: p.role[lang] ?? p.role[defaultLang],
    overview: p.overview ? (p.overview[lang] ?? p.overview[defaultLang]) : undefined,
    highlights: p.highlights[lang] ?? p.highlights[defaultLang],
    media: {
      ...p.media,
      alt: p.media.alt[lang] ?? p.media.alt[defaultLang],
    },
    href: getLocalizedPath(`/projects/${p.id}`, lang),
    liveUrl: p.url,
    tags: p.tags,
  }));
}
