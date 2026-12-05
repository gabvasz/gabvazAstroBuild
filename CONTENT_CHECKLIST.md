# Content Replacement Checklist

Use this checklist to replace all placeholder copy, media, links, and configuration across `gabVazAstro` before launching to production. Both **English (`en`)** and **Brazilian Portuguese (`pt-br`)** versions are needed for every section below.

---

## 1. Global Config & SEO

- **Production site URL** — `astro.config.mjs`
  - Add `site: "https://gabvaz.com"` inside `defineConfig({ ... })` so canonical URLs, sitemaps, and Open Graph tags do not fall back to `http://localhost:4321`.
- **Site title & meta descriptions** — `src/i18n/ui.ts`
  - `site.title` (`en` / `pt-br`)
  - `site.description` (140–160 characters summarizing your positioning in `en` and `pt-br`)
- **Social / Open Graph preview** — `src/layouts/Layout.astro`
  - Add `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:image">`, and `<link rel="canonical">` if sharing links on LinkedIn/WhatsApp/X.
- **Footer copy** — `src/components/Footer.astro` & `src/i18n/ui.ts`
  - Review `footer.note` (`"Built with Astro."` / `"Construído com Astro."`) and add any social links (GitHub, LinkedIn, Instagram, email) if desired.

---

## 2. Home — Hero

File: `src/i18n/ui.ts`

| Key | Current placeholder (`en` / `pt-br`) | What to confirm or update |
|---|---|---|
| `hero.greeting` | `"hey i'm gab vaz"` / `"oi, eu sou gab vaz"` | Final greeting line |
| `hero.title` | `"i build websites"` / `"eu construo sites"` | Main headline (keep short so it stays 1–2 lines at clamp 44–96px) |
| `hero.subtitle` | `"welcome to my portfolio"` / `"bem-vindo ao meu portfólio"` | Value proposition / subtitle |
| `hero.link.services` | `"explore my services"` / `"explore meus serviços"` | Section anchor label |
| `hero.link.work` | `"explore my latest work"` / `"veja meus últimos trabalhos"` | Section anchor label |
| `hero.link.testimonials` | `"what clients say"` / `"o que dizem os clientes"` | Section anchor label |

---

## 3. Home — Projects Reveal (6 Projects)

Files: `src/data/projects.ts` and `public/projects/`

Currently contains 6 placeholder projects (`atelier-editorial`, `kora-commerce`, `pulse-analytics`, `forma-studio`, `verve-ops`, `nord-architecture`) with animated placeholder SVGs.

For **each of the 6 projects**, provide:
1. **Slug (`id`)**: URL-safe identifier (e.g., `client-project-name`) — determines `/projects/<id>` and `/pt-br/projects/<id>`.
2. **Title (`en` & `pt-br`)**: Short, bold project name (2–4 words).
3. **Short description (`en` & `pt-br`)**: ~2–4 lines (roughly 100–145 characters) so it fits cleanly next to the `180×200px` thumbnail.
4. **Looping portrait media** in `public/projects/`:
   - Recommended: **MP4 (H.264, muted, no audio track) or WebM**, or an animated GIF/WebP.
   - Aspect ratio / dimensions: **portrait ~2:3** (`220×330px` or `440×660px` for 2× retina; crops cleanly into `180×200px` on scroll).
   - Set `media.type` to `"video"` (for `.mp4`/`.webm`) or `"image"` (for `.gif`/`.webp`/`.svg`) in `src/data/projects.ts`.
5. **Static poster image** (`media.poster`): First-frame `.jpg`/`.webp` shown when previews are paused, offscreen, or when `prefers-reduced-motion: reduce` is active.
6. **Future Case Study pages (`/projects/<id>`)**: Create `src/pages/projects/[id].astro` and `src/pages/pt-br/projects/[id].astro` (plus detailed case study copy: client, role, year, challenge, solution, tech stack, gallery, live URL) so the `"View case study ›"` links resolve to live pages.

---

## 4. Home & Detail Pages — Services (7 Services)

Files: `src/data/services.ts`, `src/i18n/ui.ts`, `src/views/ServiceDetailPage.astro`

Currently configured with 7 services (`web-development`, `wordpress`, `performance`, `seo`, `javascript-frameworks`, `tracking`, `brand-design`).

For **each of the 7 services**, review and replace:
1. **Title (`en` & `pt-br`)**: Keep concise (1–3 words) so the horizontal tab bar stays clean.
2. **Short description (`en` & `pt-br`)**: 2–3 lines shown in the pinned showcase and service header.
3. **`deliverables` (`en` & `pt-br`)**: 3–5 concrete bullet points shown under *"What's included"* / *"O que está incluído"* on `/services/<id>` and `/pt-br/servicos/<slug>`.
4. **`processNote` (`en` & `pt-br`)**: Replace the `"Placeholder workflow: ..."` text under *"How we work"* / *"Como funciona"* with your real process, timeline, or starting scope.
5. **Optional extras per service page**: Pricing range, FAQ items, or links to related case studies once `/projects/<id>` pages are created.
6. **Remove placeholder notice**: Delete `<Notice>{t("services.detail.notice")}</Notice>` from `src/views/ServiceDetailPage.astro` once real copy is in place.

---

## 5. Home — Testimonials (3 Placeholders)

File: `src/data/testimonials.ts`

For **each of the 3 testimonials** (`testimonial-01`, `testimonial-02`, `testimonial-03`), provide:
1. **Quote (`en` & `pt-br`)**: 2–4 sentences of authentic client feedback (translated or adapted for both languages).
2. **Author name**: Full name of the client (`"Client Name 01"` → real name).
3. **Role (`en` & `pt-br`)**: Job title (e.g., `"Founder"` / `"Fundadora"`).
4. **Company**: Company or brand name (`"Company Placeholder A"` → real company).

---

## 6. About Page (`/about` & `/pt-br/sobre`)

Files: `src/views/AboutPage.astro` and `src/i18n/ui.ts`

- Replace placeholder strings in `src/i18n/ui.ts`:
  - `about.heading` & `about.lead`: Short bio / intro paragraph.
  - `about.card1.title` & `about.card1.body`: Experience, background, and core stack.
  - `about.card2.title` & `about.card2.body`: How you collaborate, workflow, and values.
- Remove `<Notice>{t("about.notice")}</Notice>` from `src/views/AboutPage.astro`.
- Optional: Add a portrait/photo, timeline, or tools list.

---

## 7. Projects Page (`/projects` & `/pt-br/projetos`)

Files: `src/views/ProjectsPage.astro` and `src/i18n/ui.ts`

- Currently displays 2 placeholder `ItemCard` blocks (`projects.card1.*`, `projects.card2.*`) plus `projects.notice`.
- Replace with the full portfolio index (can pull directly from `getProjects(lang)` in `src/data/projects.ts`) with real summaries, tags, years, live links, and links to `/projects/<id>` (or `/pt-br/projetos/<id>`).
- Remove `<Notice>{t("projects.notice")}</Notice>` from `src/views/ProjectsPage.astro`.

---

## 8. Contact Page (`/contact` & `/pt-br/contato`)

Files: `src/views/ContactPage.astro` and `src/i18n/ui.ts`

- Replace placeholder strings in `src/i18n/ui.ts`:
  - `contact.lead`: Who should reach out and what to include.
  - `contact.card1.*`: Direct channels (**email address**, **WhatsApp**, **LinkedIn**, **GitHub**, etc. as clickable links).
  - `contact.card2.*`: Current availability, timezone, and typical response time.
- Decide on form handling (e.g., Formspree, Resend/Cloudflare Worker, or direct `mailto:` / WhatsApp CTA) and replace `<Notice>{t("contact.notice")}</Notice>` in `src/views/ContactPage.astro`.
- Confirm all **"Let's talk"** / **"Vamos conversar"** buttons on Services and Service Detail pages work seamlessly with this contact flow.

---

## 9. Optional Cleanup Before Launch

- **Legacy Skills tree**: `SkillsGraph.astro` was replaced on the homepage by `ServicesSection.astro`. Decide whether to delete or archive:
  - `src/components/SkillsGraph.astro`
  - `src/data/skills.ts`
  - `src/views/SkillDetailPage.astro`
  - `src/pages/skills/[id].astro` and `src/pages/pt-br/habilidades/[slug].astro`
  - Unused `d3-hierarchy`, `d3-selection`, `d3-transition`, and `@types/d3-*` packages in `package.json`
- **Unused Astro starter leftovers**:
  - `src/components/Welcome.astro`
  - `src/assets/astro.svg` and `src/assets/background.svg`
  - Default `README.md`
- **Unused `ui.ts` keys**: Remove old `home.work.*`, `home.interests.*`, `home.status.*`, and `skills.*` keys once legacy sections/pages are retired.
