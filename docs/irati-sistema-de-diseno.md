---
name: "Irati — Sistema de Diseño"
description: "Editorial, warm, bedtime-ready design system for Irati, a daily read-aloud story PWA inspired by owls and quiet nighttime rituals."
---

## Overview

**Irati** is a daily story PWA designed for a parent reading aloud to their daughter at bedtime, adaptable across ages. The design language evokes a quiet, attentive **coruja** (owl) keeping watch over a warm bedside book: unhurried, literary, and free of harsh glare or noisy visual clutter.

- **Audience:** A parent holding a phone or tablet in a dimly lit room, reading aloud while a child listens and looks on.
- **Design Style:** **Editorial Bookplate Minimalism** — crisp, flat paper-like surfaces with subtle 1px hairline borders, expressive literary serif titles, generous reading-aloud body typography, and a deliberate dark mode tuned for low-light bedtime comfort.

## Colors

The **Berry & Linen** palette pairs a deep, comforting mulberry (`primary`) with a quiet woodland moss (`secondary`) on warm linen paper (`surface`) in light mode, transitioning to warm obsidian ink (`#141311`) with soft rose-mulberry and sage accents in dark mode for late-evening reading.

- **Primary (Mulberry):** Anchors primary reading actions ("Leer en voz alta"), daily story markers, and active states.
- **Secondary (Woodland Moss):** Marks calm secondary cues such as reading-time badges, completed-story indicators, and owl-keeper notes.
- **Surfaces & Outlines:** Warm off-white linen and charcoal-brown dark surfaces avoid sterile `#FFFFFF` / `#000000` glare; `outline-variant` provides delicate 1px bookplate borders.

```yaml
colors:
  light:
    primary: "#5E1736"
    on-primary: "#FFFFFF"
    primary-container: "#7A2E4D"
    on-primary-container: "#FFECF0"
    secondary: "#376847"
    on-secondary: "#FFFFFF"
    secondary-container: "#B6EDC2"
    on-secondary-container: "#01391C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    surface: "#FEF8F3"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F3EE"
    surface-container: "#F2EDE8"
    surface-container-high: "#ECE7E2"
    on-surface: "#1D1B19"
    on-surface-variant: "#534247"
    outline: "#857277"
    outline-variant: "#D8C1C6"
  dark:
    primary: "#FFB0CA"
    on-primary: "#5B1534"
    primary-container: "#7A2E4D"
    on-primary-container: "#FFECF0"
    secondary: "#9DD3AA"
    on-secondary: "#01391C"
    secondary-container: "#205233"
    on-secondary-container: "#C7FED3"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    surface: "#141311"
    surface-container-lowest: "#0F0E0C"
    surface-container-low: "#1D1B19"
    surface-container: "#211F1D"
    surface-container-high: "#2B2A27"
    on-surface: "#E6E2DD"
    on-surface-variant: "#D8C1C6"
    outline: "#A08C91"
    outline-variant: "#534247"
```

## Typography

An **Expressive Editorial + Mono Metadata** hierarchy balances storybook warmth with effortless read-aloud legibility at arm's length:

- **Crimson Pro (`headline` / `display`):** Old-style literary serif for story titles, chapter openings, and evening greetings.
- **Lato (`body` / `title` / `label`):** Warm humanist sans-serif for story body prose (`body-lg` at 18px with generous line-height for smooth reading aloud) and UI controls.
- **Source Code Pro (`mono`):** Crisp monospace for daily story edition numbers, dates, and reading duration metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Crimson Pro"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Designed primarily for **mobile** (`390px`–`639px`, single-column fluid layout with `20px`–`24px` page margins) and **tablet** (`640px`–`1024px`, centered reading column capped at `640px` for comfortable 60–70 character line lengths during read-aloud sessions).

A strict **8px** base spacing scale (with a `4px` half-step for micro-adjustments) separates component-internal padding (`gutter-sm`, `gutter-md`) from section rhythm (`section`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 20px
```

## Elevation & Depth

Irati uses **Crisp Bookplate** flat surfaces: depth is communicated through subtle tonal container shifts (`surface-container-low`, `surface-container`) paired with delicate `1px` hairline borders (`outline-variant`), rather than drop shadows. Modals and reading controls use a clean `1px` border and high-contrast tonal separation so the page stays calm in low light.

## Shapes

Moderate, bookish **Crisp Bookplate** corners keep the interface structured and tactile without feeling cartoonish: `8px` (`DEFAULT`) for buttons, chips, and inputs, `12px` (`md`) for story cards and reader panels, and `9999px` (`full`) reserved for small status pills and icon-only controls.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and quiet, respecting a child falling asleep nearby. Interactive button feedback lands smoothly (`120ms`), while story cards and reading drawers enter with a gentle deceleration (`280ms`). No decorative loops or bouncy springs are used, and all animations honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  page-turn:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Poetic, intimate, and unhurried in Spanish. Speak to the parent with warmth without baby talk (e.g., *"Tu cuento de esta noche"*, *"La coruja eligió esta historia para Irati"*).
- **Capitalisation:** Sentence case everywhere — headings, buttons, badges, and metadata.
- **Terminology:** Always use *cuento* (never *historia* as a UI label or *artículo*), *lectura* for the reading session, and *coruja* for the nightly curator motif.
- **Button and action labels:** Clear verb phrases naming the outcome (*"Leer en voz alta"*, *"Cambiar al modo noche"*, *"Guardar en favoritos"*), never *"OK"* or *"Aceptar"*.
- **Empty & error states:** Gentle, reassuring, and actionable (e.g., *"Aún no hay cuentos guardados. Marca con una estrella los que más le gusten a Irati."*).
- **Numbers & dates:** Human-friendly Spanish dates and reading durations (e.g., *"5 DE DICIEMBRE · 6 MIN DE LECTURA"*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-label`, `toggle-description`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
