import type { Lang } from "../i18n/ui";

export interface CvSkillGroup {
  label: string;
  items: string;
}

export interface CvExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface CvEducationItem {
  year: string;
  detail: string;
}

export interface CvDocument {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  portfolioLabel: string;
  portfolioHref: string;
  linkedinLabel: string;
  linkedinHref: string;
  sections: {
    summary: string;
    skills: string;
    experience: string;
    education: string;
    courses: string;
    languages: string;
  };
  summary: string;
  skills: CvSkillGroup[];
  experience: CvExperienceItem[];
  education: CvEducationItem[];
  courses: string;
  languages: string;
}

const cvEn: CvDocument = {
  name: "Gabriel Vaz Freier",
  headline: "WordPress Developer · Front-End Developer · Web Engineer",
  location: "Curitiba, PR, Brazil (remote)",
  email: "gabvazf@gmail.com",
  phone: "+55 (41) 99822-9207",
  phoneHref: "tel:+5541998229207",
  portfolioLabel: "gabvaz.com",
  portfolioHref: "https://gabvaz.com",
  linkedinLabel: "linkedin.com/in/gabrielouvaz",
  linkedinHref: "https://www.linkedin.com/in/gabrielouvaz",
  sections: {
    summary: "Professional Summary",
    skills: "Core Skills",
    experience: "Professional Experience",
    education: "Education & Certifications",
    courses: "Courses",
    languages: "Languages",
  },
  summary:
    "WordPress and front-end developer with 5+ years of experience building, customizing and maintaining responsive, accessible websites for corporate and enterprise clients. Skilled in custom themes and plugins, Gutenberg blocks, ACF, HTML5, CSS3/SCSS, JavaScript (ES6+), jQuery, React, Next.js and TypeScript. Experienced in technical SEO, performance optimization, cross-browser QA and Git-based workflows, including a full WordPress content migration delivered successfully in 2026. Collaborative, coachable and used to working with designers, SEO specialists and project managers. Advanced English.",
  skills: [
    {
      label: "WordPress",
      items:
        "custom themes and plugins (PHP), Gutenberg blocks and patterns, ACF, Elementor, REST API, Bootscore/Bootstrap, content migration",
    },
    {
      label: "Front end",
      items:
        "HTML5, CSS3/SCSS, Flexbox/Grid, JavaScript (ES6+), jQuery, React, Next.js, TypeScript, responsive and accessible design",
    },
    {
      label: "Quality & optimization",
      items:
        "cross-browser and mobile QA, broken-link checks, PageSpeed Insights, WP Rocket, security best practices, backups, plugin and core updates",
    },
    {
      label: "SEO & marketing",
      items:
        "technical SEO, structured data (JSON-LD), Rank Math, GA4, Google Tag Manager, HubSpot, RD Station",
    },
    {
      label: "Workflow",
      items: "Git/GitHub, VS Code, Figma, Trello, Asana, Slack, Notion",
    },
  ],
  experience: [
    {
      role: "WordPress Developer",
      company: "Fulcrum Digital",
      period: "2025 – Present",
      bullets: [
        "Develop, customize and maintain WordPress websites, including custom themes and plugins, using PHP and Git-based workflows.",
        "Led a full WordPress content migration in 2026, delivered successfully.",
        "Built and maintained Gutenberg patterns and block-based layouts, improving content flexibility, consistency and editor usability.",
        "Implemented technical SEO improvements, performance optimizations, security checks and automated backups on production sites.",
        "Integrated WordPress with HubSpot for marketing automation and lead capture; built landing pages, forms, pop-ups and blog structures with reusable components.",
        "Troubleshot bugs, browser quirks and plugin conflicts, and handled preventive maintenance and version control.",
      ],
    },
    {
      role: "Designer and Web Developer (Freelance)",
      company: "gabvaz.com",
      period: "2023 – Present",
      bullets: [
        "Designed and developed custom WordPress sites and landing pages with Elementor, native PHP, Bootstrap, HTML, CSS and JavaScript.",
        "Built theme-level architecture, modular SASS and reusable design systems.",
        "Optimized sites for SEO and speed with PageSpeed Insights; managed client requirements and delivery timelines.",
      ],
    },
    {
      role: "Graphic Designer",
      company: "Cogny CSC",
      period: "2024 – 2025",
      bullets: [
        "Maintained six websites and produced social content for brands across industries, keeping brand consistency and optimized media.",
        "Built pages in Elementor and landing pages in RD Station; set up SEO analytics tools and reported on site performance.",
      ],
    },
    {
      role: "Digital Designer",
      company: "Road Marketing",
      period: "2022 – 2023",
      bullets: [
        "Created wireframes and landing pages in Figma and Photoshop; produced content for 20+ brands and designed email marketing layouts.",
      ],
    },
    {
      role: "Graphic Designer",
      company: "Brainbox Design",
      period: "2020 – 2022",
      bullets: [
        "Led adaptation and creation of national campaigns for 1,000+ Subway franchisees; produced final artwork for digital and out-of-home media.",
      ],
    },
  ],
  education: [
    { year: "2026", detail: "Training in Psychology Applied to Design (in progress)" },
    { year: "2025", detail: "Google Tag Manager (GTM) for Developers" },
    { year: "2023", detail: "Front-End and UI/UX Design, Origamid" },
    { year: "2019", detail: "Minor in Transmedia Design, Fontys for Creative Industries, Netherlands" },
    { year: "2019", detail: "B.A. in Advertising, PUCPR" },
  ],
  courses:
    "Origamid: JavaScript ES6+ (2025), JavaScript and jQuery (2025), React Complete (2025), HTML and CSS Complete, Grid, Flexbox, SASS, Bootstrap (2023), UI Advanced and UX Heuristics (2023), WordPress as CMS (2023). Other: Neuromarketing for Ads Layout, Escola Casa (2021); Instagram Strategy for Business Growth, Domestika (2020).",
  languages: "English: Advanced (writing, reading, conversation) · Portuguese: Native",
};

const cvPtBr: CvDocument = {
  ...cvEn,
  headline: "Desenvolvedor WordPress · Desenvolvedor Front-End · Web Engineer",
  location: "Curitiba, PR, Brasil (remoto)",
  sections: {
    summary: "Resumo Profissional",
    skills: "Principais Competências",
    experience: "Experiência Profissional",
    education: "Formação e Certificações",
    courses: "Cursos",
    languages: "Idiomas",
  },
  summary:
    "Desenvolvedor WordPress e front-end com mais de 5 anos de experiência criando, personalizando e mantendo sites responsivos e acessíveis para clientes corporativos e enterprise. Domínio em temas e plugins sob medida, blocos Gutenberg, ACF, HTML5, CSS3/SCSS, JavaScript (ES6+), jQuery, React, Next.js e TypeScript. Experiência em SEO técnico, otimização de performance, QA cross-browser e fluxos com Git, incluindo uma migração completa de conteúdo em WordPress entregue com sucesso em 2026. Colaborativo, em constante aprendizado e habituado a atuar com designers, especialistas de SEO e gerentes de projeto. Inglês avançado.",
  skills: [
    {
      label: "WordPress",
      items:
        "temas e plugins personalizados (PHP), blocos e patterns Gutenberg, ACF, Elementor, REST API, Bootscore/Bootstrap, migração de conteúdo",
    },
    {
      label: "Front-end",
      items:
        "HTML5, CSS3/SCSS, Flexbox/Grid, JavaScript (ES6+), jQuery, React, Next.js, TypeScript, design responsivo e acessível",
    },
    {
      label: "Qualidade e otimização",
      items:
        "QA cross-browser e mobile, verificação de links quebrados, PageSpeed Insights, WP Rocket, boas práticas de segurança, backups, atualizações de plugins e core",
    },
    {
      label: "SEO e marketing",
      items:
        "SEO técnico, dados estruturados (JSON-LD), Rank Math, GA4, Google Tag Manager, HubSpot, RD Station",
    },
    {
      label: "Fluxo de trabalho",
      items: "Git/GitHub, VS Code, Figma, Trello, Asana, Slack, Notion",
    },
  ],
  experience: [
    {
      role: "WordPress Developer",
      company: "Fulcrum Digital",
      period: "2025 – Presente",
      bullets: [
        "Desenvolvimento, personalização e manutenção de sites em WordPress, incluindo temas e plugins sob medida com PHP e fluxo baseado em Git.",
        "Liderou uma migração completa de conteúdo em WordPress em 2026, entregue com sucesso.",
        "Criação e manutenção de patterns Gutenberg e layouts baseados em blocos, ampliando flexibilidade, consistência e usabilidade editorial.",
        "Implementação de melhorias de SEO técnico, otimizações de performance, verificações de segurança e backups automatizados em produção.",
        "Integração do WordPress com HubSpot para automação de marketing e captura de leads; criação de landing pages, formulários, pop-ups e blogs com componentes reutilizáveis.",
        "Resolução de bugs, incompatibilidades entre navegadores e conflitos de plugins, além de manutenção preventiva e controle de versão.",
      ],
    },
    {
      role: "Designer e Desenvolvedor Web (Freelance)",
      company: "gabvaz.com",
      period: "2023 – Presente",
      bullets: [
        "Design e desenvolvimento de sites WordPress sob medida e landing pages com Elementor, PHP nativo, Bootstrap, HTML, CSS e JavaScript.",
        "Arquitetura de temas, SASS modular e sistemas de design reutilizáveis.",
        "Otimização de SEO e velocidade com PageSpeed Insights; gestão de requisitos e prazos junto aos clientes.",
      ],
    },
    {
      role: "Designer Gráfico",
      company: "Cogny CSC",
      period: "2024 – 2025",
      bullets: [
        "Manutenção de seis sites e produção de conteúdo social para marcas de diferentes setores, mantendo consistência visual e mídia otimizada.",
        "Construção de páginas em Elementor e landing pages no RD Station; configuração de ferramentas de SEO/analytics e relatórios de performance.",
      ],
    },
    {
      role: "Digital Designer",
      company: "Road Marketing",
      period: "2022 – 2023",
      bullets: [
        "Criação de wireframes e landing pages no Figma e Photoshop; produção de conteúdo para mais de 20 marcas e layouts de e-mail marketing.",
      ],
    },
    {
      role: "Designer Gráfico",
      company: "Brainbox Design",
      period: "2020 – 2022",
      bullets: [
        "Liderança na adaptação e criação de campanhas nacionais para mais de 1.000 franqueados Subway; fechamento de arquivos para mídia digital e OOH.",
      ],
    },
  ],
  education: [
    { year: "2026", detail: "Formação em Psicologia Aplicada ao Design (em andamento)" },
    { year: "2025", detail: "Google Tag Manager (GTM) para Desenvolvedores" },
    { year: "2023", detail: "Front-End e UI/UX Design, Origamid" },
    { year: "2019", detail: "Minor em Transmedia Design, Fontys for Creative Industries, Holanda" },
    { year: "2019", detail: "Bacharelado em Publicidade e Propaganda, PUCPR" },
  ],
  courses:
    "Origamid: JavaScript ES6+ (2025), JavaScript e jQuery (2025), React Completo (2025), HTML e CSS Completo, Grid, Flexbox, SASS, Bootstrap (2023), UI Avançado e Heurísticas de UX (2023), WordPress como CMS (2023). Outros: Neuromarketing para Layout de Anúncios, Escola Casa (2021); Estratégia de Instagram para Negócios, Domestika (2020).",
  languages: "Inglês: Avançado (escrita, leitura, conversação) · Português: Nativo",
};

export function getCvDocument(lang: Lang): CvDocument {
  return lang === "pt-br" ? cvPtBr : cvEn;
}
