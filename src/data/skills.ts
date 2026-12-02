import { defaultLang, type Lang } from "../i18n/ui";

export type Skill = {
  id: string;
  title: string;
  text: string;
  children?: Skill[];
};

type LocalizedSkill = {
  id: string;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  children?: LocalizedSkill[];
};

const localizedSkills: LocalizedSkill = {
  id: "web",
  title: {
    en: "web development",
    "pt-br": "desenvolvimento web",
  },
  text: {
    en: "Design and front-end development for the web.",
    "pt-br": "Design e desenvolvimento front-end para a web.",
  },
  children: [
    {
      id: "wordpress",
      title: {
        en: "WordPress",
        "pt-br": "WordPress",
      },
      text: {
        en: "Custom themes, plugins, ACF and Gutenberg blocks.",
        "pt-br": "Temas sob medida, plugins, ACF e blocos Gutenberg.",
      },
      children: [
        {
          id: "woo",
          title: {
            en: "WooCommerce",
            "pt-br": "WooCommerce",
          },
          text: {
            en: "Custom stores and checkout flows.",
            "pt-br": "Lojas personalizadas e fluxos de checkout.",
          },
        },
        {
          id: "acf",
          title: {
            en: "ACF Pro",
            "pt-br": "ACF Pro",
          },
          text: {
            en: "Flexible content models and options pages.",
            "pt-br": "Modelos de conteúdo flexíveis e páginas de opções.",
          },
        },
        {
          id: "gutenberg",
          title: {
            en: "Gutenberg blocks",
            "pt-br": "Blocos Gutenberg",
          },
          text: {
            en: "Custom blocks and block patterns.",
            "pt-br": "Blocos personalizados e padrões de blocos.",
          },
        },
        {
          id: "integrations",
          title: {
            en: "Integrations",
            "pt-br": "Integrações",
          },
          text: {
            en: "REST API, CRMs, forms and third-party services.",
            "pt-br": "API REST, CRMs, formulários e serviços de terceiros.",
          },
        },
        {
          id: "headless",
          title: {
            en: "Headless CMS",
            "pt-br": "Headless CMS",
          },
          text: {
            en: "WordPress as a backend for Next.js or Astro.",
            "pt-br": "WordPress como backend para Next.js ou Astro.",
          },
        },
        {
          id: "tracking",
          title: {
            en: "Content and Tracking",
            "pt-br": "Conteúdo e Rastreamento",
          },
          text: {
            en: "GA4, GTM, schema and technical SEO.",
            "pt-br": "GA4, GTM, dados estruturados e SEO técnico.",
          },
        },
      ],
    },
    {
      id: "js",
      title: {
        en: "JavaScript frameworks",
        "pt-br": "Frameworks JavaScript",
      },
      text: {
        en: "Component-based front ends.",
        "pt-br": "Interfaces baseadas em componentes.",
      },
      children: [
        {
          id: "react",
          title: {
            en: "React, TypeScript, Next.js",
            "pt-br": "React, TypeScript, Next.js",
          },
          text: {
            en: "App architecture and SSR.",
            "pt-br": "Arquitetura de aplicações e SSR.",
          },
        },
      ],
    },
    {
      id: "ai",
      title: {
        en: "AI automation",
        "pt-br": "Automação com IA",
      },
      text: {
        en: "Agents and workflows that remove repetitive work.",
        "pt-br": "Agentes e fluxos que eliminam trabalho repetitivo.",
      },
      children: [
        {
          id: "claude",
          title: {
            en: "Claude Agents",
            "pt-br": "Agentes Claude",
          },
          text: {
            en: "Agent-assisted development workflows.",
            "pt-br": "Fluxos de desenvolvimento assistidos por agentes.",
          },
        },
      ],
    },
    {
      id: "astro",
      title: {
        en: "Astro",
        "pt-br": "Astro",
      },
      text: {
        en: "Fast, content-focused sites with islands.",
        "pt-br": "Sites rápidos e focados em conteúdo com islands.",
      },
    },
  ],
};

function localizeSkill(node: LocalizedSkill, lang: Lang): Skill {
  return {
    id: node.id,
    title: node.title[lang] ?? node.title[defaultLang],
    text: node.text[lang] ?? node.text[defaultLang],
    ...(node.children
      ? { children: node.children.map((c) => localizeSkill(c, lang)) }
      : {}),
  };
}

export type FlatSkill = Skill & { parentId?: string };

export function flattenSkills(n: Skill, parentId?: string): FlatSkill[] {
  return [
    { ...n, parentId },
    ...(n.children ?? []).flatMap((c) => flattenSkills(c, n.id)),
  ];
}

export function getSkills(lang: Lang = defaultLang): Skill {
  return localizeSkill(localizedSkills, lang);
}

export function getAllSkills(lang: Lang = defaultLang): FlatSkill[] {
  return flattenSkills(getSkills(lang));
}

export const skills: Skill = getSkills(defaultLang);
export const allSkills: FlatSkill[] = getAllSkills(defaultLang);