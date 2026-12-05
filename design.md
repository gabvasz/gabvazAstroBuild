# Design System Variables

Reference of all CSS custom properties, Tailwind CSS v4 `@theme` tokens, theme overrides, component-scoped variables, and runtime canvas palettes used in `gabVazAstro`.

## Overview

- **Theme switching**: Managed via `data-theme="light"` / `data-theme="dark"` on `<html>` (`:root`), initialized inline before first paint in `src/layouts/Layout.astro`.
- **Global tokens**: Defined with Tailwind CSS v4 `@theme` and `@theme static` in `src/styles/global.css`. `@theme static` guarantees all `--text-*` CSS variables and their companion properties are emitted to `:root` so component `<style>` blocks can reference `var(--text-*)` directly.
- **Dark mode & glassmorphism overrides**: Defined in `src/styles/theme.css` under `:root` and `:root[data-theme="dark"]`.

---

## Typography

### Font Families

Defined in `@theme` (`src/styles/global.css`). Custom display font `OTJubilee Diamond` is loaded via `@font-face` from `/fonts/OTJubilee-Diamond.woff2` and `/fonts/OTJubilee-Diamond.woff` (`font-weight: 400`, `font-display: swap`), with `font-synthesis: none` applied on `h1, h2, h3`. `Quicksand Variable` is imported via `@fontsource-variable/quicksand` in `src/layouts/Layout.astro`.

| Variable | Value | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| `--font-display` | `"OTJubilee Diamond", "Domaine", Georgia, serif` | `font-display` | Display headings (`h1`, `h2`, `h3`, section titles, stat values, price figures) |
| `--font-sans` | `"Quicksand Variable", "Quicksand", ui-sans-serif, system-ui, sans-serif` | `font-sans` | Default body copy (`body`) and UI controls |
| `--font-mono` | `"Commit Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` | `font-mono` | Service index labels (`01 / 07`), ASCII scramble frames, tabular counters |

### Type Scale

Defined in `@theme static` (`src/styles/global.css`). Every scale token also emits three companion variables using the pattern `--text-<scale>--line-height`, `--text-<scale>--letter-spacing`, and `--text-<scale>--font-weight`.

#### UI & Body (`Quicksand`)

| Token | Font Size | `--line-height` | `--letter-spacing` | `--font-weight` | Tailwind Utility | Companion Variables |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-caption` | `0.75rem` | `1.4` | `0.02em` | `600` | `text-caption` | `--text-caption--line-height`, `--text-caption--letter-spacing`, `--text-caption--font-weight` |
| `--text-label` | `0.8125rem` | `1.3` | `0.02em` | `600` | `text-label` | `--text-label--line-height`, `--text-label--letter-spacing`, `--text-label--font-weight` |
| `--text-body-sm` | `0.875rem` | `1.5` | `0` | `500` | `text-body-sm` | `--text-body-sm--line-height`, `--text-body-sm--letter-spacing`, `--text-body-sm--font-weight` |
| `--text-body` | `1.0625rem` | `1.6` | `0` | `500` | `text-body` | `--text-body--line-height`, `--text-body--letter-spacing`, `--text-body--font-weight` |
| `--text-body-lg` | `1.25rem` | `1.5` | `-0.005em` | `500` | `text-body-lg` | `--text-body-lg--line-height`, `--text-body-lg--letter-spacing`, `--text-body-lg--font-weight` |

#### Display (`OTJubilee Diamond`, weight `400` only, minimum `24px`)

| Token | Font Size | `--line-height` | `--letter-spacing` | `--font-weight` | Tailwind Utility / Element | Companion Variables |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--text-subheading` | `1.5rem` | `1.2` | `-0.01em` | `400` | `text-subheading` / `h3` | `--text-subheading--line-height`, `--text-subheading--letter-spacing`, `--text-subheading--font-weight` |
| `--text-heading-sm` | `2.5rem` | `1.1` | `-0.02em` | `400` | `text-heading-sm` | `--text-heading-sm--line-height`, `--text-heading-sm--letter-spacing`, `--text-heading-sm--font-weight` |
| `--text-heading` | `clamp(2.25rem, 1.5rem + 3vw, 4rem)` | `1.05` | `-0.025em` | `400` | `text-heading` / `h2` | `--text-heading--line-height`, `--text-heading--letter-spacing`, `--text-heading--font-weight` |
| `--text-heading-lg` | `clamp(3rem, 1.75rem + 5vw, 6rem)` | `1` | `-0.03em` | `400` | `text-heading-lg` / `h1` | `--text-heading-lg--line-height`, `--text-heading-lg--letter-spacing`, `--text-heading-lg--font-weight` |
| `--text-display` | `clamp(4rem, 2rem + 9vw, 9rem)` | `0.95` | `-0.04em` | `400` | `text-display` | `--text-display--line-height`, `--text-display--letter-spacing`, `--text-display--font-weight` |

---

## Colors

### Brand & Surfaces

Light defaults are declared in `@theme` (`src/styles/global.css`), and dark mode overrides are declared under `:root[data-theme="dark"]` (`src/styles/theme.css`).

| Variable | Light Mode | Dark Mode | Tailwind Token | Role |
| :--- | :--- | :--- | :--- | :--- |
| `--color-paper` | `#F7F6F2` | `#170f0b` | `bg-paper` | Page canvas background |
| `--color-surface` | `#FFFFFF` | `#221712` | `bg-surface` | Card and elevated surface fill |
| `--color-band` | `#220800` | `#0e0603` | `bg-band` | High-contrast dark band / `PriceBlock` surface |
| `--color-band-soft` | `#8FB8B6` | `#8FB8B6` *(inherited)* | `*-band-soft` | Secondary accent for band regions |
| `--color-band-text` | `#DDE9E8` | `#DDE9E8` *(inherited)* | `text-band-text` | Body text inside `bg-band` blocks |
| `--color-ink` | `#220800` | `#f7f6f2` | `text-ink` | Primary foreground text and active borders |
| `--color-muted` | `#6B6A64` | `#a9a398` | `text-muted` | Secondary copy, captions, inactive tabs |
| `--color-border` | `#DEDBD3` | `#3a2d25` | `border-border` | Hairline borders and card dividers |
| `--color-chip` | `#F1EFE9` | `#2b201a` | `bg-chip` | Tag pills and `Notice` callout fill |
| `--color-accent` | `#ff6c18` | `#ff6c18` *(inherited)* | `*-accent` | Primary brand orange, CTAs, focus rings, particle cloud base |
| `--color-accent-soft` | `#E3EEED` | `#3b2113` | `bg-accent-soft` | Soft tint fill for `Badge` |
| `--color-accent-ink` | `#a43b00` | `#ff9a5c` | `text-accent-ink` | High-contrast accent text on soft/surface backgrounds |
| `--color-logo` | `#e94e1b` | `#e94e1b` *(inherited)* | `*-logo` | Brand mark / logo color |

### Neutral Ramp

Declared in `@theme` (`src/styles/global.css`).

| Variable | Value | Tailwind Token |
| :--- | :--- | :--- |
| `--color-void-black` | `#000000` | `*-void-black` |
| `--color-surface-gradient` | `#0b0e14` | `*-surface-gradient` |
| `--color-graphite-hairline` | `#292d30` | `*-graphite-hairline` |
| `--color-charcoal` | `#464a4d` | `*-charcoal` |
| `--color-iron` | `#6e727a` | `*-iron` |
| `--color-ash-gray` | `#a1a4a5` | `*-ash-gray` |
| `--color-smoke-gray` | `#abafb4` | `*-smoke-gray` |
| `--color-bone-white` | `#f0f0f0` | `*-bone-white` |

### Secondary & Status Palette

Declared in `@theme` (`src/styles/global.css`).

| Variable | Value | Tailwind Token |
| :--- | :--- | :--- |
| `--color-iris-violet` | `#9281f7` | `*-iris-violet` |
| `--color-iris-violet-glow` | `#baa7ff` | `*-iris-violet-glow` |
| `--color-signal-blue` | `#3b9eff` | `*-signal-blue` |
| `--color-sky-blue` | `#70b8ff` | `*-sky-blue` |
| `--color-pulse-green` | `#3ad389` | `*-pulse-green` |
| `--color-amber` | `#ffca16` | `*-amber` |
| `--color-amber-glow` | `#ffd60a` | `*-amber-glow` |
| `--color-crimson` | `#ff6465` | `*-crimson` |
| `--color-alarm-red` | `#ff9592` | `*-alarm-red` |

> **Note (`src/components/Status.astro`)**: The `<Status>` pill component currently uses component-level hex classes rather than CSS variables: `success` (`bg-[#e6f8ef] text-[#12724a]`), `warning` (`bg-[#fff6d6] text-[#7a5b00]`), `error` (`bg-[#ffe9e9] text-[#a8272a]`), and `info` (`bg-[#e4f1ff] text-[#0b5cad]`).

---

## Glassmorphism, Radii & Shadows

### Liquid Glass Tokens (`src/styles/theme.css`)

Used by the `.glass` class (`Header.astro`, popover menu, and `SkillsGraph.astro` fallbacks).

| Variable | Light Mode (`:root`) | Dark Mode (`:root[data-theme="dark"]`) | Role |
| :--- | :--- | :--- | :--- |
| `--glass-highlight` | `rgb(255 255 255 / 0.4)` | `rgb(255 255 255 / 0.12)` | Cursor-tracked radial glow in `.glass` |
| `--glass-rim` | `rgb(255 255 255 / 0.6)` | `rgb(255 255 255 / 0.16)` | Top `1px` inset specular highlight |
| `--glass-shadow` | `rgb(34 8 0 / 0.25)` | `rgb(0 0 0 / 0.55)` | Elevated drop shadow under floating glass |

### Border Radii (`src/styles/global.css`)

| Variable | Value | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| `--radius-lg` | `10px` | `rounded-lg` | Standard rounded elements |
| `--radius-card` | `14px` | `rounded-card` | `ItemCard`, `PriceBlock`, `StatCard`, `ServicesSection` cards, `TestimonialsSection` cards |

### Shadows (`src/styles/global.css`)

| Variable | Value | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| `--shadow-hairline` | `rgba(176, 199, 217, 0.145) 0 0 0 1px` | `shadow-hairline` | Crisp 1px subtle border shadow |
| `--shadow-halo` | `#000 0 0 0 8px` | `shadow-halo` | Dark ring halo shadow |
| `--shadow-card` | `rgba(0, 0, 0, 0.1) 0 1px 3px 0, rgba(0, 0, 0, 0.1) 0 1px 2px -1px` | `shadow-card` | Floating detail cards (`SkillsGraph.astro`) |

---

## Component-Scoped Variables & Anchor Names

| Variable / Identifier | Default / Values | Source File | Purpose |
| :--- | :--- | :--- | :--- |
| `--mx` | `50%` (updated dynamically to `${e.clientX - r.left}px`) | `src/styles/theme.css`, `src/components/Header.astro` | Horizontal cursor origin for `.glass` radial highlight |
| `--my` | `0px` (updated dynamically to `${e.clientY - r.top}px`) | `src/styles/theme.css`, `src/components/Header.astro` | Vertical cursor origin for `.glass` radial highlight |
| `--menu-button` | CSS `anchor-name` | `src/components/Header.astro` | Anchor reference for `.site-menu` (`inset-block-start: anchor(--menu-button bottom)`) |
| `--d` | `0ms` default (`0ms`, `120ms`, `240ms`, `380ms`) | `src/components/Hero.astro` | Staggered entrance `animation-delay` on `.hero-in` elements |
| `--sg-glass` | `color-mix(in srgb, var(--color-surface) 50%, transparent)` | `src/components/SkillsGraph.astro` | Scoped glass panel background alias |
| `--sg-border` | `color-mix(in srgb, var(--color-ink) 12%, transparent)` | `src/components/SkillsGraph.astro` | Scoped panel border alias |
| `--sg-fg` | `var(--color-ink)` | `src/components/SkillsGraph.astro` | Scoped foreground text and node dot fill |
| `--sg-line` | `var(--color-ink)` | `src/components/SkillsGraph.astro` | Scoped SVG connector stroke color |
| `--sg-accent` | `var(--color-accent)` | `src/components/SkillsGraph.astro` | Scoped focus ring color for graph nodes |

---

## Runtime Canvas & Layout Conventions

### `ThemedLiquidGrid` (`src/components/ThemedLiquidGrid.tsx`)

Observes `data-theme` on `<html>` via `MutationObserver` and passes theme-aware canvas parameters to `LiquidGrid`:

| Theme | `lineColor` | `glowColor` | Geometry & Physics |
| :--- | :--- | :--- | :--- |
| Light | `#22080026` | `#ff6c18` | `mode="dots"`, `background="rgba(0,0,0,0)"`, `cellSize={20}`, `lineWidth={1}`, `radius={58}`, `intensity={30}`, `opacity: 0.45` |
| Dark | `#F7F6F233` | `#ff6c18` | Same geometry (`collide={true}`, `clickRipple={true}`) |

### `ServicesSection` Particle Palette (`src/components/ServicesSection.astro`)

Reads `--color-accent` (defaulting to `#ff6c18`) via `getComputedStyle(document.documentElement)` and derives a 3-stop RGBA palette at runtime:

- **Light**: `[rgba(r, g, b, 0.74), rgba(r-48, g-34, b-16, 0.88), rgba(r, g, b, 1)]`
- **Dark**: `[rgba(r, g, b, 0.72), rgba(r+30, g+56, b+78, 0.92), rgba(255, 242, 228, 0.96)]`

### Global Layout & Focus Conventions

- **Container (`src/components/Container.astro`)**: `max-w-[1040px]`, horizontal padding `18px` (`px-[18px]`) on mobile and `28px` (`md:px-7`) at `md+`.
- **Keyboard Focus (`:focus-visible`)**: `outline: 2px solid var(--color-accent)` with `outline-offset: 2px` or `3px`.
