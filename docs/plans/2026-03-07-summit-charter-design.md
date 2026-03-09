# Summit Charter — Design Document
Date: 2026-03-07
Status: ✅ Implemented — see [implementation plan](./2026-03-08-summit-charter-implementation.md)

## Overview

White-label Next.js rebuild of air-zermatt.ch/en layout for portfolio showcase.
Brand: Summit Charter — fictional alpine helicopter operations company.
Port: 3004

## Brand Identity

- **Name:** Summit Charter
- **Tagline:** "Elevate Your Perspective"
- **Sub-tagline:** "Alpine Helicopter Operations — Tours · Rescue · Transport · Training"
- **Setting:** The Alps (fictional, no specific country)

### Colors
- Primary red: `#C8102E`
- Dark charcoal: `#1C1C1E`
- Mid gray: `#4A4A4A`
- Off-white: `#F5F5F0`
- White: `#FFFFFF`

### Typography
- Headings: Inter (Bold / Black weight)
- Body: Inter / system sans

### Logo
Stylized rotor blade forming a mountain peak / S-mark (SVG, built in code)

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Images:** next/image with AI-generated placeholders (unsplash/placeholder initially)
- **Port:** 3004 (`next dev -p 3004`)

---

## Site Structure

### Navigation
- Experience
- Rescue
- Operations
- Training Centre
- Company
- Shop

### Pages

#### Root
- `/` — Home: hero fullscreen, 4 service tiles, stats strip, featured section cards

#### Experience
- `/experience` — Hub: all service cards overview
- `/experience/scenic-tours` — Alpine Scenic Tours: routes, pricing tiers, gallery
- `/experience/heli-skiing` — Heli-Skiing: runs, packages, booking CTA
- `/experience/private-transfer` — Private Transfer: destinations, fleet, booking form

#### Rescue
- `/rescue` — Mountain Rescue: service overview, emergency info, patron CTA

#### Operations
- `/operations` — Hub overview
- `/operations/cargo` — Cargo & Logistics: freight services, capabilities
- `/operations/aerial-media` — Aerial Media: film & photo flights, portfolio reel

#### Training Centre
- `/training` — Hub: course catalogue, simulator info

#### Company
- `/company` — About: our story, team, careers

#### Shop
- `/shop` — Product grid, categories, product cards

---

## Content Strategy

All text is AI-generated and original (no air-zermatt copy).
All images are AI-generated or replaced with high-quality alpine/aviation stock.
No real phone numbers, addresses, or identifying info from original brand.

---

## Layout Reference (from air-zermatt.ch)

Original site uses:
- Full-viewport hero with overlay text + CTA
- Horizontal nav with mega-menu dropdowns
- Card grids for services
- Stats/numbers strip
- Full-bleed image sections
- Footer with nav links + contact + social

All layout patterns are replicated in Next.js components.

---

## Component Architecture

- `Layout` — shared header + footer wrapper
- `Navbar` — top nav with mega-menu dropdowns
- `Hero` — fullscreen hero with image/video, overlay, CTA
- `ServiceGrid` — 2x2 or 3-col card grid
- `StatsStrip` — horizontal numbers bar
- `FeatureCard` — large image + text side-by-side section
- `PageHero` — inner page hero (smaller than home)
- `CTABanner` — full-width colored CTA strip
- `ProductGrid` — shop product cards
- `Footer` — nav columns + tagline + copyright
