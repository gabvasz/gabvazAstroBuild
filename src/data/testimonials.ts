import { defaultLang, type Lang } from "../i18n/ui";

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};

type LocalizedTestimonial = {
  id: string;
  quote: Record<Lang, string>;
  author: string;
  role: Record<Lang, string>;
  company: string;
};

const localizedTestimonials: LocalizedTestimonial[] = [
  {
    id: "testimonial-01",
    quote: {
      en: "Placeholder testimonial 01 — Replace with a real client quote describing how the new site improved speed, clarity, and editing workflows.",
      "pt-br":
        "Depoimento placeholder 01 — Substitua por um relato real de cliente destacando melhoria em velocidade, clareza e facilidade de edição.",
    },
    author: "Client Name 01",
    role: {
      en: "Founder",
      "pt-br": "Fundadora",
    },
    company: "Company Placeholder A",
  },
  {
    id: "testimonial-02",
    quote: {
      en: "Placeholder testimonial 02 — Replace with feedback about communication, custom WordPress or Astro implementation, and launch reliability.",
      "pt-br":
        "Depoimento placeholder 02 — Substitua por feedback sobre comunicação, implementação sob medida em WordPress ou Astro e entrega pontual.",
    },
    author: "Client Name 02",
    role: {
      en: "Marketing Lead",
      "pt-br": "Líder de Marketing",
    },
    company: "Company Placeholder B",
  },
  {
    id: "testimonial-03",
    quote: {
      en: "Placeholder testimonial 03 — Replace with measurable outcomes after launch, such as cleaner tracking, better SEO structure, or higher conversions.",
      "pt-br":
        "Depoimento placeholder 03 — Substitua por resultados concretos após o lançamento, como rastreamento confiável, SEO ou mais conversões.",
    },
    author: "Client Name 03",
    role: {
      en: "Product Director",
      "pt-br": "Diretor de Produto",
    },
    company: "Company Placeholder C",
  },
];

export function getTestimonials(lang: Lang = defaultLang): Testimonial[] {
  return localizedTestimonials.map((item) => ({
    id: item.id,
    quote: item.quote[lang] ?? item.quote[defaultLang],
    author: item.author,
    role: item.role[lang] ?? item.role[defaultLang],
    company: item.company,
  }));
}
