---
name: "Dojo Zen Castelló — Kyoto Cedar & Charcoal"
description: "A serene, editorial light-mode design system for Dojo Zen Castelló, pairing warm limestone surfaces and deep cedar green with crisp typography and structured navigation."
---

## Overview

This design system shapes the digital presence of **Dojo Zen Castelló**, a Soto Zen meditation center in Castellón de la Plana under the teachings of Maestro Lluís Nansen Salas. The interface balances **contemplative minimalism** with **editorial clarity**: generous breathing room, disciplined typographic hierarchy, and immediate visibility for weekly Zazen schedules and first-visit guidance.

The visual language avoids ornate wellness clichés in favor of quiet architectural restraint—warm off-white paper surfaces, deep cedar green primary actions, and warm amber highlights used sparingly for schedule cues and active states.

## Colors

The palette draws from Kyoto cedar wood, sumi ink, and warm limestone paper. Light mode is the primary experience; dark mode tokens are provided for system parity.

- **Primary (`#15382C` light):** Deep cedar green used for primary calls to action, active navigation indicators, and key structural accents.
- **Secondary (`#914C18` light):** Warm terracotta-amber used sparingly for schedule highlights, first-visit badges, and subtle interactive accents.
- **Surface (`#FAF9F7` light):** Warm off-white paper background that reduces glare and supports calm, extended reading.

```yaml
colors:
  light:
    primary: "#15382C"
    on-primary: "#FFFFFF"
    primary-container: "#2D4F42"
    on-primary-container: "#9BC0AF"
    secondary: "#914C18"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDA468"
    on-secondary-container: "#763802"
    tertiary: "#4B2825"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#653E3A"
    on-tertiary-container: "#E0ABA5"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9F7"
    on-background: "#1A1C1B"
    surface: "#FAF9F7"
    surface-dim: "#DADAD8"
    surface-bright: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F4F1"
    surface-container: "#EEEEEB"
    surface-container-high: "#E8E8E6"
    surface-container-highest: "#E2E3E0"
    on-surface: "#1A1C1B"
    surface-variant: "#DDE4DF"
    on-surface-variant: "#414845"
    outline: "#717974"
    outline-variant: "#C1C8C3"
    inverse-surface: "#2F312F"
    inverse-on-surface: "#F1F1EE"
    inverse-primary: "#A9CFBE"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#A9CFBE"
    on-primary: "#14362B"
    primary-container: "#2D4F42"
    on-primary-container: "#9BC0AF"
    secondary: "#FFB689"
    on-secondary: "#512400"
    secondary-container: "#733500"
    on-secondary-container: "#F9A065"
    tertiary: "#F0B9B3"
    on-tertiary: "#492723"
    tertiary-container: "#653E3A"
    on-tertiary-container: "#E0ABA5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121413"
    on-background: "#E2E3E0"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383A38"
    surface-container-lowest: "#0D0F0D"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#292A29"
    surface-container-highest: "#333534"
    on-surface: "#E2E3E0"
    surface-variant: "#414845"
    on-surface-variant: "#C1C8C3"
    outline: "#8B928E"
    outline-variant: "#414845"
    inverse-surface: "#E2E3E0"
    inverse-on-surface: "#2F312F"
    inverse-primary: "#436557"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-family editorial pairing: **Newsreader** brings literary calm and poise to headlines; **Source Sans 3** ensures crisp legibility across navigation, body copy, and mobile UI; **Source Code Pro** anchors times, addresses, and schedule metadata with tabular precision.

```yaml
typography:
  display-lg:
    fontFamily: "Newsreader"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 54px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Newsreader"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Newsreader"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Source Sans 3"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Source Sans 3"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Source Sans 3"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Source Sans 3"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Source Sans 3"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses a **12-column Fixed-Max-Width Grid** (`max-w-[1200px]`) on desktop (`1280px`) and a **single-column fluid grid** with `16px`–`20px` horizontal margins on mobile (`390px`). A compact utility-first rhythm keeps key schedule and location details visible immediately below the hero without forcing long scrolls.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 64px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container-lowest`) and **1px hairline borders** (`outline-variant`) rather than drop shadows. Photography is framed cleanly within bounded aspect-ratio containers (`16:9` hero banner with a dark gradient scrim for legibility; `4:3` editorial cards) so images never overwhelm the layout.

## Shapes

Crisp editorial geometry: subtle `4px` corners on buttons, inputs, and cards keep the interface structured and modern, while `9999px` pills are reserved for compact language toggles (`ES | CA`) and status tags.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and unhurried. Interactive hover states respond within `150ms` using `ease-out`, while mobile navigation drawers enter smoothly over `250ms`. Nothing loops or pulses.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, clear, and welcoming—never esoteric or salesy. Speaks directly to newcomers curious about Zazen as well as regular practitioners.
- **Capitalisation:** Sentence case across all headings, navigation links, and buttons (e.g., *Sobre la práctica*, *Avisar de primera asistencia*).
- **Navigation terminology:** Consolidate fragmented links into five clear destinations: *Inicio*, *La práctica*, *Linaje*, *Recursos* (grouping Blog, Textos, Sutras, Mediateca, Imágenes), and *Contacto*, paired with an explicit `ES / CA` language switcher.
- **Action labels:** Verb-led and specific (*Confirmar primera visita*, *Ver ubicación en mapa*, *Explorar la práctica*).
- **Schedule & address formatting:** Always display day, time, and arrival note together (`Martes · 20:00 h · Llegar 10 min antes`) in `Source Code Pro` with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** keep hero and card imagery strictly bounded with `object-cover` and explicit aspect ratios so photos never stretch full-screen uncontrollably.
- **Do** keep the Tuesday `20:00 h` schedule and `Calle Barrachina, 75` address scannable above or immediately after the fold.
- **Don't** use heavy drop shadows, neon gradients, or decorative numbered badges (`01 / 02 / 03`).
- **Don't** scatter secondary links (Sutras, Textos, Mediateca, Imágenes) as separate top-level header items; group them under *Recursos*.
