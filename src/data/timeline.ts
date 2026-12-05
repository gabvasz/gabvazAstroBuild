import { defaultLang, type Lang } from "../i18n/ui";

export type TimelineCategory = "work" | "education";

export type TimelineCourseLink = {
  label: string;
  url: string;
};

export type TimelineItem = {
  id: string;
  year: string;
  period: string;
  category: TimelineCategory;
  role: string;
  organization: string;
  organizationUrl?: string;
  location?: string;
  highlights: string[];
  courseLinks?: TimelineCourseLink[];
  tags: string[];
};

type LocalizedCourseLink = {
  label: Record<Lang, string>;
  url: string;
};

type LocalizedTimelineItem = {
  id: string;
  year: string;
  period: Record<Lang, string>;
  category: TimelineCategory;
  role: Record<Lang, string>;
  organization: Record<Lang, string>;
  organizationUrl?: string;
  location?: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  courseLinks?: LocalizedCourseLink[];
  tags: Record<Lang, string[]>;
};

const localizedTimeline: LocalizedTimelineItem[] = [
  {
    id: "origamid-fullstack-2026",
    year: "2026",
    period: {
      en: "2026",
      "pt-br": "2026",
    },
    category: "education",
    role: {
      en: "TypeScript, Next.js, SQLite & Node.js Track",
      "pt-br": "Trilha TypeScript, Next.js, SQLite & Node.js",
    },
    organization: {
      en: "Origamid",
      "pt-br": "Origamid",
    },
    organizationUrl: "https://www.origamid.com/",
    highlights: {
      en: [
        "Static typing with TypeScript and full-stack React architecture with Next.js (App Router, Server Components, Server Actions, and caching).",
        "Relational database modeling with SQLite (SQL queries, indexes, and schemas) and back-end APIs in pure Node.js (routing, streams, and authentication).",
      ],
      "pt-br": [
        "Tipagem estática com TypeScript e arquitetura full-stack em Next.js (App Router, Server Components, Server Actions e estratégias de cache).",
        "Modelagem de banco de dados relacional com SQLite (queries SQL, índices e esquemas) e criação de APIs back-end em Node.js puro (rotas, streams e autenticação).",
      ],
    },
    courseLinks: [
      {
        label: { en: "TypeScript", "pt-br": "TypeScript" },
        url: "https://www.origamid.com/curso/typescript-para-iniciantes/",
      },
      {
        label: { en: "Next.js", "pt-br": "Next.js" },
        url: "https://www.origamid.com/curso/next-js/",
      },
      {
        label: { en: "SQLite", "pt-br": "SQLite" },
        url: "https://www.origamid.com/curso/banco-de-dados-sqlite/",
      },
      {
        label: { en: "Node.js", "pt-br": "Node.js" },
        url: "https://www.origamid.com/curso/back-end-node-js/",
      },
    ],
    tags: {
      en: [],
      "pt-br": [],
    },
  },
  {
    id: "psychology-design-2026",
    year: "2026",
    period: {
      en: "2026 · In progress",
      "pt-br": "2026 · Em andamento",
    },
    category: "education",
    role: {
      en: "Training in Psychology Applied to Design",
      "pt-br": "Formação em Psicologia Aplicada ao Design",
    },
    organization: {
      en: "Ângulo R · Linguagem Secreta",
      "pt-br": "Ângulo R · Linguagem Secreta",
    },
    organizationUrl: "https://angulor.com/linguagemsecreta/",
    highlights: {
      en: [
        "Studying cognitive biases, visual perception, and behavioral psychology applied to UX, digital interfaces, and decision-making.",
      ],
      "pt-br": [
        "Estudo de vieses cognitivos, percepção visual e psicologia comportamental aplicados a UX, interfaces digitais e tomada de decisão.",
      ],
    },
    courseLinks: [
      {
        label: { en: "Linguagem Secreta", "pt-br": "Linguagem Secreta" },
        url: "https://angulor.com/linguagemsecreta/",
      },
    ],
    tags: {
      en: ["UX Psychology", "Cognitive Design", "Usability"],
      "pt-br": ["Psicologia em UX", "Design Cognitivo", "Usabilidade"],
    },
  },
  {
    id: "fulcrum-digital",
    year: "2025",
    period: {
      en: "Jun 2025 – Present",
      "pt-br": "Jun 2025 – Atual",
    },
    category: "work",
    role: {
      en: "WordPress Developer",
      "pt-br": "Desenvolvedor WordPress",
    },
    organization: {
      en: "Fulcrum Digital",
      "pt-br": "Fulcrum Digital",
    },
    organizationUrl: "https://fulcrumdigital.com",
    location: {
      en: "New York, US · Remote",
      "pt-br": "Nova York, EUA · Remoto",
    },
    highlights: {
      en: [
        "Develop, customize, and maintain enterprise WordPress websites, custom PHP themes, and plugins using Git-based workflows.",
        "Led a full WordPress content migration in 2026, delivered with zero content loss or security incidents.",
        "Built reusable Gutenberg patterns and block-based layouts, improving editor usability and layout consistency.",
        "Implemented technical SEO (JSON-LD structured data), performance optimizations, automated backups, and HubSpot integrations.",
      ],
      "pt-br": [
        "Desenvolvimento, customização e manutenção de sites corporativos em WordPress, temas próprios em PHP e plugins com fluxo Git.",
        "Liderei a migração completa de conteúdo em WordPress em 2026, entregue sem perda de dados ou incidentes de segurança.",
        "Construção de padrões Gutenberg reutilizáveis e layouts em blocos para dar autonomia e consistência à edição.",
        "Implementação de SEO técnico (dados estruturados JSON-LD), otimização de performance, rotinas de backup e integração com HubSpot.",
      ],
    },
    tags: {
      en: ["WordPress", "PHP", "Gutenberg", "HubSpot", "Technical SEO", "Git"],
      "pt-br": ["WordPress", "PHP", "Gutenberg", "HubSpot", "SEO Técnico", "Git"],
    },
  },
  {
    id: "courses-2025",
    year: "2025",
    period: {
      en: "2025",
      "pt-br": "2025",
    },
    category: "education",
    role: {
      en: "JavaScript, React & Analytics Specializations",
      "pt-br": "Especializações em JavaScript, React e Analytics",
    },
    organization: {
      en: "Origamid & Google",
      "pt-br": "Origamid e Google",
    },
    organizationUrl: "https://www.origamid.com/",
    highlights: {
      en: [
        "Google Tag Manager (GTM) for Developers: container setup, custom event tracking, and measurement workflows.",
        "Origamid front-end tracks: JavaScript ES6+ Complete, React Complete, and JavaScript & jQuery.",
      ],
      "pt-br": [
        "Google Tag Manager (GTM) para Desenvolvedores: configuração de contêineres, rastreamento de eventos e fluxos de mensuração.",
        "Formações front-end na Origamid: JavaScript ES6+ Completo, React Completo e JavaScript & jQuery.",
      ],
    },
    courseLinks: [
      {
        label: { en: "JavaScript ES6+", "pt-br": "JavaScript ES6+" },
        url: "https://www.origamid.com/curso/javascript-completo-es6/",
      },
      {
        label: { en: "React Complete", "pt-br": "React Completo" },
        url: "https://www.origamid.com/curso/react-completo/",
      },
      {
        label: { en: "JavaScript & jQuery", "pt-br": "JavaScript & jQuery" },
        url: "https://www.origamid.com/curso/javascript-e-jquery/",
      },
    ],
    tags: {
      en: ["GTM", "GA4"],
      "pt-br": ["GTM", "GA4"],
    },
  },
  {
    id: "cogny-csc",
    year: "2024",
    period: {
      en: "Nov 2024 – Jun 2025",
      "pt-br": "Nov 2024 – Jun 2025",
    },
    category: "work",
    role: {
      en: "Digital & Graphic Designer",
      "pt-br": "Designer Digital e Gráfico",
    },
    organization: {
      en: "Cogny CSC",
      "pt-br": "Cogny CSC",
    },
    location: {
      en: "Curitiba, Brazil",
      "pt-br": "Curitiba, PR",
    },
    highlights: {
      en: [
        "Maintained and optimized 6 websites across brands, aligning visual identity, media assets, and UI usability improvements.",
        "Built pages in Elementor and landing pages in RD Station; configured SEO analysis tools and performance reporting.",
        "Created packaging, labels with regulatory compliance, print materials, and digital campaign assets.",
      ],
      "pt-br": [
        "Manutenção e otimização de 6 sites institucionais, garantindo consistência de marca, otimização de mídia e melhorias de UI.",
        "Criação de páginas no Elementor e landing pages no RD Station, além de configuração de ferramentas de SEO e relatórios de performance.",
        "Desenvolvimento de embalagens e rótulos com adequação regulatória, materiais impressos e peças digitais.",
      ],
    },
    tags: {
      en: ["Elementor", "RD Station", "SEO", "UI Design", "Branding"],
      "pt-br": ["Elementor", "RD Station", "SEO", "UI Design", "Branding"],
    },
  },
  {
    id: "gabvaz-freelance",
    year: "2023",
    period: {
      en: "Mar 2023 – Present",
      "pt-br": "Mar 2023 – Atual",
    },
    category: "work",
    role: {
      en: "Web Developer & Digital Designer",
      "pt-br": "Desenvolvedor Web e Designer Digital",
    },
    organization: {
      en: "gabvaz.com · Freelance",
      "pt-br": "gabvaz.com · Freelance",
    },
    organizationUrl: "https://gabvaz.com",
    location: {
      en: "Brazil · Remote",
      "pt-br": "Brasil · Remoto",
    },
    highlights: {
      en: [
        "End-to-end web conception, Figma prototyping, and custom WordPress development with native PHP, ACF, Bootstrap, SASS, Elementor, and JavaScript.",
        "Created complete visual identities, logos, color systems, typography, and brand manuals for clients across industries.",
        "Optimized sites for technical SEO, security, and Core Web Vitals (PageSpeed Insights), managing projects from discovery to launch.",
      ],
      "pt-br": [
        "Concepção web de ponta a ponta, prototipagem no Figma e desenvolvimento WordPress sob medida com PHP nativo, ACF, Bootstrap, SASS, Elementor e JavaScript.",
        "Criação de identidades visuais completas, logos, paletas, tipografia e manuais de marca para empresas de diferentes setores.",
        "Otimização de SEO técnico, segurança e Core Web Vitals (PageSpeed Insights), com gestão completa de escopo e prazos junto aos clientes.",
      ],
    },
    tags: {
      en: ["WordPress", "ACF", "SASS", "Bootstrap", "Figma", "Brand Identity"],
      "pt-br": ["WordPress", "ACF", "SASS", "Bootstrap", "Figma", "Identidade Visual"],
    },
  },
  {
    id: "origamid-2023",
    year: "2023",
    period: {
      en: "2023",
      "pt-br": "2023",
    },
    category: "education",
    role: {
      en: "Front-End & UI/UX Design Certification",
      "pt-br": "Formação em Front-End e UI/UX Design",
    },
    organization: {
      en: "Origamid",
      "pt-br": "Origamid",
    },
    organizationUrl: "https://www.origamid.com/",
    highlights: {
      en: [
        "Completed intensive tracks in HTML & CSS Complete, CSS Grid Layout, Flexbox, modular SASS, and Bootstrap.",
        "Completed UI Advanced, UX Heuristics, and WordPress as CMS.",
      ],
      "pt-br": [
        "Conclusão dos cursos de HTML e CSS Completo, CSS Grid Layout, Flexbox, SASS modular e Bootstrap.",
        "Formação em UI Design Avançado, Heurísticas de UX e WordPress como CMS.",
      ],
    },
    courseLinks: [
      {
        label: { en: "HTML & CSS", "pt-br": "HTML e CSS" },
        url: "https://www.origamid.com/curso/html-e-css-para-iniciantes/",
      },
      {
        label: { en: "CSS Grid", "pt-br": "CSS Grid" },
        url: "https://www.origamid.com/curso/css-grid-layout/",
      },
      {
        label: { en: "CSS Flexbox", "pt-br": "CSS Flexbox" },
        url: "https://www.origamid.com/curso/css-flexbox/",
      },
      {
        label: { en: "CSS with SASS", "pt-br": "CSS com SASS" },
        url: "https://www.origamid.com/curso/css-com-sass/",
      },
      {
        label: { en: "Bootstrap 4", "pt-br": "Bootstrap 4" },
        url: "https://www.origamid.com/curso/bootstrap-4/",
      },
      {
        label: { en: "UI Advanced", "pt-br": "UI Design Avançado" },
        url: "https://www.origamid.com/curso/ui-design-avancado/",
      },
      {
        label: { en: "UX Heuristics", "pt-br": "UX Heurísticas" },
        url: "https://www.origamid.com/curso/ux-design-heuristicas/",
      },
      {
        label: { en: "WordPress as CMS", "pt-br": "WordPress como CMS" },
        url: "https://www.origamid.com/curso/wordpress-como-cms/",
      },
    ],
    tags: {
      en: [],
      "pt-br": [],
    },
  },
  {
    id: "road-marketing",
    year: "2022",
    period: {
      en: "Mar 2022 – Feb 2023",
      "pt-br": "Mar 2022 – Fev 2023",
    },
    category: "work",
    role: {
      en: "Digital & Social Media Designer",
      "pt-br": "Designer Digital e de Social Media",
    },
    organization: {
      en: "Road Marketing",
      "pt-br": "Road Marketing",
    },
    organizationUrl: "https://road.ag/",
    location: {
      en: "Rio de Janeiro, Brazil",
      "pt-br": "Rio de Janeiro, RJ",
    },
    highlights: {
      en: [
        "Designed wireframes, landing pages, email marketing layouts, and digital campaigns for 20+ brands using Figma, Photoshop, Illustrator, and After Effects.",
        "Built a multi-brand design system to organize assets across 30+ clients, increasing content production speed by 30%.",
      ],
      "pt-br": [
        "Criação de wireframes, landing pages, layouts de e-mail marketing e campanhas digitais para mais de 20 marcas com Figma, Photoshop, Illustrator e After Effects.",
        "Desenvolvi um design system para organizar ativos de mais de 30 clientes, aumentando a velocidade de produção em 30%.",
      ],
    },
    tags: {
      en: ["Figma", "Design Systems", "Landing Pages", "Email Marketing"],
      "pt-br": ["Figma", "Design Systems", "Landing Pages", "E-mail Marketing"],
    },
  },
  {
    id: "brainbox-design",
    year: "2020",
    period: {
      en: "Dec 2019 – Mar 2022",
      "pt-br": "Dez 2019 – Mar 2022",
    },
    category: "work",
    role: {
      en: "Graphic Designer",
      "pt-br": "Designer Gráfico",
    },
    organization: {
      en: "Brainbox Design for Business",
      "pt-br": "Brainbox Design for Business",
    },
    organizationUrl: "https://brainboxdesign.com.br/",
    location: {
      en: "Curitiba, Brazil",
      "pt-br": "Curitiba, PR",
    },
    highlights: {
      en: [
        "Led adaptation and creation of national marketing campaigns for 1,000+ Subway franchisees across Brazil.",
        "Produced and finalized digital and Out-of-Home (OOH) media assets—billboards, bus wraps, and print—using InDesign and Photoshop.",
        "Completed courses in Neuromarketing for Ads Layout (Escola Casa, 2021) and Instagram Strategy for Business Growth (Domestika, 2020).",
      ],
      "pt-br": [
        "Adaptação e criação de campanhas nacionais de marketing para mais de 1.000 franqueados Subway em todo o Brasil.",
        "Finalização de peças digitais e mídia Out-of-Home (OOH) — outdoors, busdoor e impressos — com Adobe InDesign e Photoshop.",
        "Cursos concluídos no período: Neuromarketing para Layout de Anúncios (Escola Casa, 2021) e Estratégia no Instagram para Negócios (Domestika, 2020).",
      ],
    },
    tags: {
      en: ["National Campaigns", "OOH", "InDesign", "Photoshop", "Neuromarketing"],
      "pt-br": ["Campanhas Nacionais", "OOH", "InDesign", "Photoshop", "Neuromarketing"],
    },
  },
  {
    id: "visuality-comunicacao",
    year: "2019",
    period: {
      en: "Jan 2019 – Oct 2019",
      "pt-br": "Jan 2019 – Out 2019",
    },
    category: "work",
    role: {
      en: "Social Media Designer",
      "pt-br": "Designer de Social Media",
    },
    organization: {
      en: "Visuality Comunicação",
      "pt-br": "Visuality Comunicação",
    },
    organizationUrl: "https://visuality.com.br/",
    location: {
      en: "Curitiba, Brazil",
      "pt-br": "Curitiba, PR",
    },
    highlights: {
      en: [
        "Created visual layouts, motion graphics, and short-form video campaigns using Illustrator, Photoshop, and After Effects.",
        "Implemented design systems in Figma for visual consistency and collaborated on UI/UX conception for client websites.",
      ],
      "pt-br": [
        "Criação de layouts visuais, motion graphics e vídeos curtos para campanhas digitais com Illustrator, Photoshop e After Effects.",
        "Organização de design systems no Figma e colaboração na concepção de interfaces (UI/UX) para sites.",
      ],
    },
    tags: {
      en: ["UI/UX", "Figma", "Motion Graphics", "Social Media"],
      "pt-br": ["UI/UX", "Figma", "Motion Graphics", "Social Media"],
    },
  },
  {
    id: "academic-foundation",
    year: "2019",
    period: {
      en: "2015 – 2020 · Exchange 2018 – 2019",
      "pt-br": "2015 – 2020 · Intercâmbio 2018 – 2019",
    },
    category: "education",
    role: {
      en: "B.A. in Advertising & Minor in Transmedia Design",
      "pt-br": "Graduação em Publicidade e Propaganda & Transmídia Design",
    },
    organization: {
      en: "PUCPR & Fontys University (Netherlands)",
      "pt-br": "PUCPR & Fontys University (Holanda)",
    },
    highlights: {
      en: [
        "Bachelor's degree in Advertising (Publicidade e Propaganda) at Pontifícia Universidade Católica do Paraná (PUCPR).",
        "Continuing education / Minor in Transmedia Design and Visual Communication at Fontys University of Applied Sciences, Netherlands (Aug 2018 – Feb 2019).",
      ],
      "pt-br": [
        "Bacharelado em Publicidade e Propaganda pela Pontifícia Universidade Católica do Paraná (PUCPR).",
        "Formação continuada / Minor em Transmedia Design e Comunicação Visual na Fontys University of Applied Sciences, na Holanda (Ago 2018 – Fev 2019).",
      ],
    },
    tags: {
      en: ["Advertising", "Transmedia Design", "PUCPR", "Fontys NL"],
      "pt-br": ["Publicidade", "Transmídia Design", "PUCPR", "Fontys NL"],
    },
  },
];

export function getTimeline(lang: Lang = defaultLang): TimelineItem[] {
  return localizedTimeline.map((item) => ({
    id: item.id,
    year: item.year,
    period: item.period[lang] ?? item.period[defaultLang],
    category: item.category,
    role: item.role[lang] ?? item.role[defaultLang],
    organization: item.organization[lang] ?? item.organization[defaultLang],
    organizationUrl: item.organizationUrl,
    location: item.location ? (item.location[lang] ?? item.location[defaultLang]) : undefined,
    highlights: item.highlights[lang] ?? item.highlights[defaultLang],
    courseLinks: item.courseLinks?.map((c) => ({
      label: c.label[lang] ?? c.label[defaultLang],
      url: c.url,
    })),
    tags: item.tags[lang] ?? item.tags[defaultLang],
  }));
}
