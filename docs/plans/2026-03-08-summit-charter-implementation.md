# Summit Charter Implementation Plan

> **Status: ✅ COMPLETE** — All 15 tasks implemented across sessions 2026-03-08 and 2026-03-09.
>
> **GitHub:** https://github.com/simonspacecake/HeliActionPortfolio (branch: `master`)
>
> **Next steps:** Replace Unsplash placeholder images with AI-generated alpine/aviation imagery.

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a white-label Next.js 15 portfolio site for "Summit Charter" — a fictional alpine helicopter company — cloning the layout and structure of air-zermatt.ch/en with fully original branding, AI-generated copy, and placeholder imagery.

**Architecture:** App Router with shared Layout (Navbar + Footer), reusable UI components, and 12 static pages across 6 nav sections. All content is hardcoded (no CMS, no database). Images use next/image with Unsplash URLs initially — to be swapped for AI-generated images later.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Inter font via next/font

---

## Brand Tokens (reference throughout)

```
Primary red:   #C8102E
Dark charcoal: #1C1C1E
Mid gray:      #4A4A4A
Off-white:     #F5F5F0
White:         #FFFFFF
Font:          Inter (Bold/Black for headings, Regular for body)
Port:          3004
```

---

### Task 1: Scaffold Next.js Project

**Files:**
- Create: `package.json` (via CLI)
- Create: `next.config.ts`
- Create: `tailwind.config.ts`
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`

**Step 1: Initialize the project**

```bash
cd /Users/aireal.agency/SERVER/GitHubRepos/HeliActionPortfolio
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --no-eslint \
  --import-alias "@/*"
```

When prompted, accept defaults. Do NOT create a new directory — use `.` to scaffold in place.

**Step 2: Verify it runs on port 3004**

```bash
npm run dev -- -p 3004
```

Expected: `▲ Next.js 15.x.x — Local: http://localhost:3004`

**Step 3: Update package.json dev script to always use port 3004**

In `package.json`, change:
```json
"dev": "next dev --turbopack",
```
to:
```json
"dev": "next dev --turbopack -p 3004",
```

**Step 4: Configure next.config.ts for external images**

```typescript
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
```

**Step 5: Set up global CSS with design tokens**

Replace contents of `src/app/globals.css`:

```css
@import "tailwindcss";

:root {
  --red: #C8102E;
  --dark: #1C1C1E;
  --mid: #4A4A4A;
  --light: #F5F5F0;
  --white: #FFFFFF;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--white);
  color: var(--dark);
  font-family: var(--font-inter), system-ui, sans-serif;
}
```

**Step 6: Update root layout with Inter font**

```typescript
// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Summit Charter — Alpine Helicopter Operations",
  description: "Elevate Your Perspective. Alpine scenic tours, heli-skiing, rescue, cargo, and pilot training.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

**Step 7: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js 15 project with Tailwind and Inter font"
```

---

### Task 2: Navigation Data & Types

**Files:**
- Create: `src/lib/nav.ts`
- Create: `src/lib/types.ts`

**Step 1: Create shared types**

```typescript
// src/lib/types.ts
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceCard {
  title: string;
  description: string;
  href: string;
  image: string;
}

export interface Stat {
  value: string;
  label: string;
}
```

**Step 2: Create nav data**

```typescript
// src/lib/nav.ts
import { NavItem } from "./types";

export const navItems: NavItem[] = [
  {
    label: "Experience",
    href: "/experience",
    children: [
      { label: "All Experiences", href: "/experience" },
      { label: "Alpine Scenic Tours", href: "/experience/scenic-tours" },
      { label: "Heli-Skiing", href: "/experience/heli-skiing" },
      { label: "Private Transfer", href: "/experience/private-transfer" },
    ],
  },
  {
    label: "Rescue",
    href: "/rescue",
    children: [
      { label: "Mountain Rescue", href: "/rescue" },
    ],
  },
  {
    label: "Operations",
    href: "/operations",
    children: [
      { label: "Overview", href: "/operations" },
      { label: "Cargo & Logistics", href: "/operations/cargo" },
      { label: "Aerial Media", href: "/operations/aerial-media" },
    ],
  },
  {
    label: "Training Centre",
    href: "/training",
    children: [
      { label: "Training Overview", href: "/training" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "About Us", href: "/company" },
    ],
  },
  {
    label: "Shop",
    href: "/shop",
  },
];
```

**Step 3: Commit**

```bash
git add src/lib/
git commit -m "feat: add nav data and shared types"
```

---

### Task 3: Navbar Component

**Files:**
- Create: `src/components/Navbar.tsx`

**Step 1: Build the Navbar**

```typescript
// src/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "@/lib/nav";
import { NavItem } from "@/lib/types";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1C1C1E] text-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 4L28 26H4L16 4Z" fill="#C8102E"/>
            <path d="M10 26 Q16 14 22 26" stroke="white" strokeWidth="1.5" fill="none"/>
          </svg>
          <span className="font-black text-lg tracking-tight">
            SUMMIT <span className="text-[#C8102E]">CHARTER</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className="px-4 py-5 text-sm font-semibold tracking-wide uppercase hover:text-[#C8102E] transition-colors flex items-center gap-1"
              >
                {item.label}
                {item.children && item.children.length > 1 && (
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                    <path d="M0 0l5 6 5-6H0z"/>
                  </svg>
                )}
              </Link>

              {/* Dropdown */}
              {item.children && item.children.length > 1 && openMenu === item.label && (
                <div className="absolute top-full left-0 bg-white text-[#1C1C1E] shadow-xl min-w-[220px] py-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-5 py-3 text-sm font-medium hover:bg-[#F5F5F0] hover:text-[#C8102E] transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/experience/scenic-tours"
            className="hidden lg:inline-flex bg-[#C8102E] text-white text-sm font-bold px-5 py-2.5 hover:bg-red-700 transition-colors uppercase tracking-wide"
          >
            Book Now
          </Link>
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6"/>
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1C1C1E] border-t border-white/10">
          {navItems.map((item) => (
            <div key={item.href}>
              <Link
                href={item.href}
                className="block px-6 py-3 font-semibold uppercase text-sm tracking-wide hover:text-[#C8102E]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && item.children.length > 1 && (
                <div className="bg-black/20">
                  {item.children.slice(1).map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-10 py-2.5 text-sm text-white/70 hover:text-[#C8102E]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/Navbar.tsx
git commit -m "feat: add Navbar with dropdown menus and mobile toggle"
```

---

### Task 4: Footer Component

**Files:**
- Create: `src/components/Footer.tsx`

**Step 1: Build the Footer**

```typescript
// src/components/Footer.tsx
import Link from "next/link";

const footerSections = [
  {
    title: "Experience",
    links: [
      { label: "Alpine Scenic Tours", href: "/experience/scenic-tours" },
      { label: "Heli-Skiing", href: "/experience/heli-skiing" },
      { label: "Private Transfer", href: "/experience/private-transfer" },
    ],
  },
  {
    title: "Rescue",
    links: [
      { label: "Mountain Rescue", href: "/rescue" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "Cargo & Logistics", href: "/operations/cargo" },
      { label: "Aerial Media", href: "/operations/aerial-media" },
    ],
  },
  {
    title: "Training",
    links: [
      { label: "Training Centre", href: "/training" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/company" },
      { label: "Shop", href: "/shop" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1E] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Logo + tagline */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 4L28 26H4L16 4Z" fill="#C8102E"/>
              <path d="M10 26 Q16 14 22 26" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <span className="font-black text-xl tracking-tight">
              SUMMIT <span className="text-[#C8102E]">CHARTER</span>
            </span>
          </div>
          <p className="text-white/50 text-sm">Elevate Your Perspective.</p>
        </div>

        {/* Nav columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#C8102E] mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Summit Charter AG. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Alpine Helicopter Operations
          </p>
        </div>
      </div>
    </footer>
  );
}
```

**Step 2: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "feat: add Footer with nav columns and brand mark"
```

---

### Task 5: Layout Wrapper + Reusable UI Components

**Files:**
- Create: `src/components/SiteLayout.tsx`
- Create: `src/components/ui/Hero.tsx`
- Create: `src/components/ui/PageHero.tsx`
- Create: `src/components/ui/ServiceCard.tsx`
- Create: `src/components/ui/StatsStrip.tsx`
- Create: `src/components/ui/CTABanner.tsx`
- Create: `src/components/ui/FeatureSection.tsx`
- Create: `src/components/ui/SectionTitle.tsx`

**Step 1: SiteLayout wrapper**

```typescript
// src/components/SiteLayout.tsx
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}
```

**Step 2: Hero (fullscreen, home only)**

```typescript
// src/components/ui/Hero.tsx
import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export default function Hero({ title, subtitle, ctaLabel, ctaHref, image, imageAlt }: HeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end pb-20">
      <Image
        src={image}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <p className="text-[#C8102E] font-bold uppercase tracking-widest text-sm mb-3">
          Summit Charter
        </p>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 max-w-3xl">
          {title}
        </h1>
        <p className="text-white/80 text-lg max-w-xl mb-8">{subtitle}</p>
        <Link
          href={ctaHref}
          className="inline-flex bg-[#C8102E] text-white font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-red-700 transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
```

**Step 3: PageHero (inner pages)**

```typescript
// src/components/ui/PageHero.tsx
import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
}

export default function PageHero({ title, subtitle, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative h-80 md:h-[420px] flex items-end pb-12">
      <Image src={image} alt={imageAlt} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight">{title}</h1>
        {subtitle && <p className="text-white/75 mt-3 text-lg max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}
```

**Step 4: ServiceCard**

```typescript
// src/components/ui/ServiceCard.tsx
import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  image: string;
}

export default function ServiceCard({ title, description, href, image }: ServiceCardProps) {
  return (
    <Link href={href} className="group block relative overflow-hidden aspect-[4/3]">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-white font-black text-xl mb-2">{title}</h3>
        <p className="text-white/70 text-sm leading-relaxed">{description}</p>
        <span className="inline-block mt-3 text-[#C8102E] text-xs font-bold uppercase tracking-widest">
          Learn More →
        </span>
      </div>
    </Link>
  );
}
```

**Step 5: StatsStrip**

```typescript
// src/components/ui/StatsStrip.tsx
interface Stat {
  value: string;
  label: string;
}

export default function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-[#1C1C1E] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-4xl md:text-5xl font-black text-[#C8102E]">{stat.value}</p>
              <p className="text-white/60 text-sm mt-2 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

**Step 6: CTABanner**

```typescript
// src/components/ui/CTABanner.tsx
import Link from "next/link";

interface CTABannerProps {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  dark?: boolean;
}

export default function CTABanner({ title, body, ctaLabel, ctaHref, dark }: CTABannerProps) {
  const bg = dark ? "bg-[#1C1C1E]" : "bg-[#C8102E]";
  const text = "text-white";
  return (
    <section className={`${bg} py-16`}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className={`${text} text-3xl font-black mb-3`}>{title}</h2>
          <p className="text-white/70 max-w-xl">{body}</p>
        </div>
        <Link
          href={ctaHref}
          className="flex-shrink-0 bg-white text-[#1C1C1E] font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-[#F5F5F0] transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
```

**Step 7: FeatureSection**

```typescript
// src/components/ui/FeatureSection.tsx
import Image from "next/image";
import Link from "next/link";

interface FeatureSectionProps {
  title: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export default function FeatureSection({
  title, body, ctaLabel, ctaHref, image, imageAlt, reverse
}: FeatureSectionProps) {
  return (
    <section className="grid md:grid-cols-2 min-h-[480px]">
      <div className={`relative ${reverse ? "md:order-2" : ""}`}>
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>
      <div className={`bg-[#F5F5F0] flex items-center p-12 lg:p-20 ${reverse ? "md:order-1" : ""}`}>
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-[#1C1C1E] mb-5 leading-tight">{title}</h2>
          <p className="text-[#4A4A4A] leading-relaxed mb-6">{body}</p>
          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="inline-flex bg-[#C8102E] text-white font-bold px-6 py-3 uppercase tracking-widest text-sm hover:bg-red-700 transition-colors"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
```

**Step 8: SectionTitle**

```typescript
// src/components/ui/SectionTitle.tsx
export default function SectionTitle({
  label,
  title,
  subtitle,
  center,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  const align = center ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-2xl mb-10 ${align}`}>
      {label && (
        <p className="text-[#C8102E] text-xs font-bold uppercase tracking-widest mb-3">{label}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-black text-[#1C1C1E] leading-tight">{title}</h2>
      {subtitle && <p className="text-[#4A4A4A] mt-4 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
```

**Step 9: Commit**

```bash
git add src/components/
git commit -m "feat: add SiteLayout and reusable UI components"
```

---

### Task 6: Home Page

**Files:**
- Modify: `src/app/page.tsx`

**Step 1: Build the home page**

```typescript
// src/app/page.tsx
import SiteLayout from "@/components/SiteLayout";
import Hero from "@/components/ui/Hero";
import StatsStrip from "@/components/ui/StatsStrip";
import ServiceCard from "@/components/ui/ServiceCard";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";
import SectionTitle from "@/components/ui/SectionTitle";

const stats = [
  { value: "40+", label: "Years of Experience" },
  { value: "12k+", label: "Flight Hours Annually" },
  { value: "98%", label: "Mission Success Rate" },
  { value: "24/7", label: "Rescue Availability" },
];

const services = [
  {
    title: "Alpine Scenic Tours",
    description: "Breathtaking aerial tours over glaciers, peaks, and alpine valleys.",
    href: "/experience/scenic-tours",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    title: "Heli-Skiing",
    description: "Access untouched powder runs far beyond any ski lift.",
    href: "/experience/heli-skiing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
  },
  {
    title: "Mountain Rescue",
    description: "Elite rescue operations in the most demanding alpine terrain.",
    href: "/rescue",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
  },
  {
    title: "Cargo & Logistics",
    description: "Precision cargo transport to sites unreachable by road.",
    href: "/operations/cargo",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800",
  },
];

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero
        title="Above Every Summit"
        subtitle="Alpine helicopter operations for tours, rescue, transport, and professional training."
        ctaLabel="Explore Experiences"
        ctaHref="/experience"
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Helicopter flying over alpine peaks"
      />

      <StatsStrip stats={stats} />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="What We Do"
            title="Four Pillars of Alpine Excellence"
            subtitle="From sightseeing to life-saving missions — Summit Charter operates across every dimension of alpine aviation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            {services.map((s) => (
              <ServiceCard key={s.href} {...s} />
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="More Than a Flight — An Experience"
        body="Our expert pilots navigate the world's most spectacular alpine corridors, bringing you closer to nature than you've ever been. Whether you're chasing glaciers or powder runs, Summit Charter delivers every time."
        ctaLabel="Book a Tour"
        ctaHref="/experience/scenic-tours"
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200"
        imageAlt="Helicopter scenic tour"
      />

      <FeatureSection
        title="When Every Second Matters"
        body="Our rescue teams are on standby 24 hours a day, 365 days a year. Trained in the most demanding conditions, our crews combine speed, skill, and the right equipment to save lives in the Alps."
        ctaLabel="Mountain Rescue"
        ctaHref="/rescue"
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1200"
        imageAlt="Rescue helicopter in mountains"
        reverse
      />

      <CTABanner
        title="Ready to Elevate Your Perspective?"
        body="Book your alpine scenic tour or heli-ski package today. Our team is ready to take you above the clouds."
        ctaLabel="Book Now"
        ctaHref="/experience/scenic-tours"
      />
    </SiteLayout>
  );
}
```

**Step 2: Verify the page loads at http://localhost:3004**

Run: `npm run dev` and open browser.
Expected: Full home page with hero, stats strip, 4 service cards, 2 feature sections, CTA banner.

**Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: build home page with hero, stats, services, and CTA"
```

---

### Task 7: Experience Hub Page

**Files:**
- Create: `src/app/experience/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/experience/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionTitle from "@/components/ui/SectionTitle";
import CTABanner from "@/components/ui/CTABanner";

const experiences = [
  {
    title: "Alpine Scenic Tours",
    description: "Glacier overflights, peak circuits, and valley panoramas from above.",
    href: "/experience/scenic-tours",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  {
    title: "Heli-Skiing",
    description: "Drop into pristine off-piste terrain with professional ski guides.",
    href: "/experience/heli-skiing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800",
  },
  {
    title: "Private Transfer",
    description: "Point-to-point helicopter transfers across the Alps.",
    href: "/experience/private-transfer",
    image: "https://images.unsplash.com/photo-1583243567890-4a1c3ee8c0cb?w=800",
  },
];

export default function ExperiencePage() {
  return (
    <SiteLayout>
      <PageHero
        title="Experience"
        subtitle="Unforgettable alpine adventures from the air."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Alpine helicopter experience"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Our Experiences"
            title="Choose Your Adventure"
            subtitle="Whether you seek the thrill of untouched powder or the serenity of a glacier overflight, we have the perfect experience for you."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {experiences.map((e) => (
              <ServiceCard key={e.href} {...e} />
            ))}
          </div>
        </div>
      </section>
      <CTABanner
        title="Gift an Experience"
        body="Give the gift of altitude. Our gift vouchers are available for all tour packages."
        ctaLabel="View Vouchers"
        ctaHref="/shop"
        dark
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/experience/page.tsx
git commit -m "feat: add Experience hub page"
```

---

### Task 8: Alpine Scenic Tours Page

**Files:**
- Create: `src/app/experience/scenic-tours/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/experience/scenic-tours/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const routes = [
  {
    name: "Glacier Circuit",
    duration: "25 min",
    price: "CHF 290 / person",
    description: "Fly over three ancient glaciers and circle the massif's highest peak. Ideal for first-time visitors.",
  },
  {
    name: "Grand Alpine Tour",
    duration: "45 min",
    price: "CHF 490 / person",
    description: "Extended panoramic tour covering the full alpine ridge, valley towns, and pristine snowfields.",
  },
  {
    name: "Sunset Summit",
    duration: "30 min",
    price: "CHF 390 / person",
    description: "Time your flight with the golden hour for the most dramatic alpine photography.",
  },
];

export default function ScenicToursPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Alpine Scenic Tours"
        subtitle="See the Alps from a perspective few ever experience."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600"
        imageAlt="Alpine scenic helicopter tour"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Tour Routes"
            title="Choose Your Route"
            subtitle="All tours depart from our Alpine Heliport and include a full safety briefing. Private bookings available."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {routes.map((r) => (
              <div key={r.name} className="border border-[#E5E5E5] p-8 hover:border-[#C8102E] transition-colors">
                <h3 className="font-black text-xl text-[#1C1C1E] mb-1">{r.name}</h3>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">{r.duration}</span>
                  <span className="text-xs text-[#4A4A4A]">{r.price}</span>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{r.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Safety First, Always"
        body="Every flight is operated by EASA-certified pilots with thousands of mountain flying hours. We conduct full pre-flight briefings and adhere to the strictest alpine aviation safety standards."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
        imageAlt="Pilot safety briefing"
        reverse
      />

      <CTABanner
        title="Ready for Takeoff?"
        body="Contact our team to book your scenic tour or inquire about private group flights."
        ctaLabel="Make an Enquiry"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/experience/scenic-tours/page.tsx
git commit -m "feat: add Alpine Scenic Tours page with routes and pricing"
```

---

### Task 9: Heli-Skiing Page

**Files:**
- Create: `src/app/experience/heli-skiing/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/experience/heli-skiing/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const packages = [
  {
    name: "Discovery Run",
    runs: "3 runs",
    vertical: "~2,000m vertical",
    description: "Perfect introduction to heli-skiing. Guided descent on intermediate off-piste terrain.",
  },
  {
    name: "Expert Day",
    runs: "6 runs",
    vertical: "~5,000m vertical",
    description: "Full day of steep couloirs, glacier runs, and expert terrain. Guides only take advanced skiers.",
  },
  {
    name: "Private Expedition",
    runs: "Custom",
    vertical: "Custom",
    description: "Design your own heli-ski day with a dedicated pilot and certified mountain guide.",
  },
];

export default function HeliSkiingPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Heli-Skiing"
        subtitle="Untouched powder. Unreachable runs. Unforgettable descents."
        image="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1600"
        imageAlt="Heli-skiing in the Alps"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Packages"
            title="Heli-Ski Packages"
            subtitle="All packages include certified mountain guides, avalanche safety equipment, and a pre-run weather and terrain briefing."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {packages.map((p) => (
              <div key={p.name} className="bg-[#F5F5F0] p-8">
                <h3 className="font-black text-xl text-[#1C1C1E] mb-2">{p.name}</h3>
                <div className="flex gap-4 mb-4">
                  <span className="text-xs font-bold text-[#C8102E] uppercase tracking-widest">{p.runs}</span>
                  <span className="text-xs text-[#4A4A4A]">{p.vertical}</span>
                </div>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Season: December to April"
        body="We operate exclusively during peak snow conditions, selecting only the finest terrain each day based on snowpack analysis and weather. Our pilots know every ridgeline and can access zones no lift will ever reach."
        image="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200"
        imageAlt="Alpine winter snowfield"
        reverse
      />

      <CTABanner
        title="Drop Into the Alps"
        body="Heli-ski bookings fill up fast in peak season. Reserve your dates early."
        ctaLabel="Enquire Now"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/experience/heli-skiing/page.tsx
git commit -m "feat: add Heli-Skiing page"
```

---

### Task 10: Private Transfer Page

**Files:**
- Create: `src/app/experience/private-transfer/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/experience/private-transfer/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const routes = [
  { from: "Geneva Airport", to: "Alpine Heliport", time: "~18 min" },
  { from: "Zurich", to: "Alpine Heliport", time: "~35 min" },
  { from: "Milan", to: "Alpine Heliport", time: "~40 min" },
  { from: "Alpine Heliport", to: "Custom Destination", time: "On request" },
];

export default function PrivateTransferPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Private Transfer"
        subtitle="Skip the road. Arrive in style."
        image="https://images.unsplash.com/photo-1583243567890-4a1c3ee8c0cb?w=1600"
        imageAlt="Private helicopter transfer"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Routes"
            title="Popular Transfer Routes"
            subtitle="We operate fixed and on-demand transfer routes connecting major airports and cities to our Alpine Heliport. Private charters available to any accessible landing zone."
          />
          <div className="mt-8 divide-y divide-[#E5E5E5]">
            {routes.map((r) => (
              <div key={r.from + r.to} className="flex items-center justify-between py-5">
                <div>
                  <span className="font-bold text-[#1C1C1E]">{r.from}</span>
                  <span className="mx-3 text-[#4A4A4A]">→</span>
                  <span className="font-bold text-[#1C1C1E]">{r.to}</span>
                </div>
                <span className="text-[#C8102E] font-bold text-sm">{r.time}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Fleet Built for Comfort"
        body="Our transfer fleet combines speed and cabin comfort — perfect for executives, families, and VIPs. All aircraft are equipped with noise-attenuating headsets, climate control, and premium seating."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200"
        imageAlt="Helicopter interior"
        reverse
      />

      <CTABanner
        title="Book Your Transfer"
        body="Our team handles all logistics. Just tell us where you need to be."
        ctaLabel="Request a Quote"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/experience/private-transfer/page.tsx
git commit -m "feat: add Private Transfer page"
```

---

### Task 11: Rescue Page

**Files:**
- Create: `src/app/rescue/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/rescue/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const capabilities = [
  { title: "HEMS Operations", body: "Helicopter Emergency Medical Service — rapid patient extraction and onboard stabilization." },
  { title: "Mountain Search & Rescue", body: "High-altitude search operations using thermal imaging and experienced alpine guides." },
  { title: "Winch & Long-line Rescue", body: "Precision extraction from terrain inaccessible by ground crews." },
  { title: "Inter-Hospital Transfer", body: "Critical care patient transfers between alpine clinics and major trauma centers." },
];

export default function RescuePage() {
  return (
    <SiteLayout>
      <PageHero
        title="Mountain Rescue"
        subtitle="24/7 elite rescue operations across the alpine region."
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1600"
        imageAlt="Rescue helicopter in mountains"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Rescue Operations"
            title="When Every Second Counts"
            subtitle="Our rescue crews are trained to operate in the most extreme alpine environments. Equipped with the latest medical and rescue technology."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {capabilities.map((c) => (
              <div key={c.title} className="border-l-4 border-[#C8102E] pl-6 py-2">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{c.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Support the Mission"
        body="Become a Summit Charter Rescue Patron and help us maintain our standby readiness. Your annual contribution ensures that our crews, equipment, and aircraft are always mission-ready — whether it's a summer hiker or a winter mountaineer."
        ctaLabel="Become a Patron"
        ctaHref="/company"
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
        imageAlt="Rescue team"
        reverse
      />

      <CTABanner
        title="Emergency?"
        body="In an alpine emergency, call our 24-hour rescue coordination center immediately."
        ctaLabel="Emergency Contact"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/rescue/page.tsx
git commit -m "feat: add Mountain Rescue page"
```

---

### Task 12: Operations Hub + Cargo Page + Aerial Media Page

**Files:**
- Create: `src/app/operations/page.tsx`
- Create: `src/app/operations/cargo/page.tsx`
- Create: `src/app/operations/aerial-media/page.tsx`

**Step 1: Build Operations hub**

```typescript
// src/app/operations/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import ServiceCard from "@/components/ui/ServiceCard";
import SectionTitle from "@/components/ui/SectionTitle";

const ops = [
  {
    title: "Cargo & Logistics",
    description: "Precision freight delivery to alpine construction sites, infrastructure projects, and remote locations.",
    href: "/operations/cargo",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800",
  },
  {
    title: "Aerial Media",
    description: "Film and photography flights for productions, documentaries, and commercial campaigns.",
    href: "/operations/aerial-media",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800",
  },
];

export default function OperationsPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Operations"
        subtitle="Professional aviation services for industry and media."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1600"
        imageAlt="Helicopter operations"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Services" title="Commercial Aviation Services" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 mt-8">
            {ops.map((o) => (
              <ServiceCard key={o.href} {...o} />
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
```

**Step 2: Build Cargo page**

```typescript
// src/app/operations/cargo/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const capabilities = [
  { title: "Construction Supply", body: "Deliver building materials, equipment, and prefabricated elements to high-altitude construction sites inaccessible by road." },
  { title: "Infrastructure Maintenance", body: "Power line inspection, cable car maintenance, and alpine infrastructure support across the region." },
  { title: "Agricultural Transport", body: "Livestock relocation, alpine meadow supply runs, and seasonal agricultural logistics." },
  { title: "Remote Area Resupply", body: "Mountain huts, research stations, and isolated facilities — we keep remote operations running." },
];

export default function CargoPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Cargo & Logistics"
        subtitle="Where roads end, Summit Charter begins."
        image="https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1600"
        imageAlt="Cargo helicopter"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Capabilities"
            title="Precision Freight, Any Altitude"
            subtitle="Our cargo operations are certified to the highest commercial aviation standards. We handle payloads from small precision loads to multi-tonne external sling operations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {capabilities.map((c) => (
              <div key={c.title} className="bg-[#F5F5F0] p-8">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{c.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection
        title="Long-Line & Sling Operations"
        body="Our pilots are certified for precision long-line cargo operations — ideal for construction, infrastructure, and agricultural tasks requiring exact placement at altitude."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200"
        imageAlt="Cargo sling operation"
        reverse
      />
      <CTABanner
        title="Plan Your Cargo Operation"
        body="Our operations team will assess your logistics needs and propose the most efficient solution."
        ctaLabel="Get in Touch"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
```

**Step 3: Build Aerial Media page**

```typescript
// src/app/operations/aerial-media/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const services = [
  { title: "Feature Film Support", body: "Full production support including location scouting, camera ship configuration, and certified aerial cinematographers." },
  { title: "Commercial Production", body: "Fast turnaround aerial work for automotive, lifestyle, and luxury brand campaigns." },
  { title: "Documentary Flights", body: "Long-duration observation flights for wildlife, environmental, and adventure documentaries." },
  { title: "Photography Charters", body: "Private charters for photographers who need precise positioning and flight stability." },
];

export default function AerialMediaPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Aerial Media"
        subtitle="Your lens. Our altitude. Extraordinary results."
        image="https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1600"
        imageAlt="Aerial film production"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Production Services"
            title="Film & Photography from the Sky"
            subtitle="We work closely with production teams, DOPs, and photography directors to achieve the exact shots they need. Safety, precision, and creativity — guaranteed."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {services.map((s) => (
              <div key={s.title} className="border border-[#E5E5E5] p-8 hover:border-[#C8102E] transition-colors">
                <h3 className="font-black text-lg text-[#1C1C1E] mb-2">{s.title}</h3>
                <p className="text-[#4A4A4A] text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FeatureSection
        title="Certified Aerial Camera Platforms"
        body="Our modified aircraft can carry a range of gyro-stabilized camera systems. We work with RED, ARRI, and Sony cinema cameras, as well as high-resolution still systems. Our pilots are trained to maintain precise hover and altitude for critical shots."
        image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200"
        imageAlt="Aerial camera system"
        reverse
      />
      <CTABanner
        title="Start Your Production"
        body="Send us your shot list and schedule. We'll handle the rest from above."
        ctaLabel="Contact Production Team"
        ctaHref="/company"
      />
    </SiteLayout>
  );
}
```

**Step 4: Commit**

```bash
git add src/app/operations/
git commit -m "feat: add Operations hub, Cargo, and Aerial Media pages"
```

---

### Task 13: Training Centre Page

**Files:**
- Create: `src/app/training/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/training/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const courses = [
  { name: "Mountain Emergency Medicine — Winter", duration: "5 days", audience: "Medical professionals, rescue teams" },
  { name: "Mountain Emergency Medicine — Summer", duration: "5 days", audience: "Medical professionals, rescue teams" },
  { name: "HEMS Crew Member Certification", duration: "10 days", audience: "Paramedics, nurses, rescue personnel" },
  { name: "Dynamic Hoisting Operations", duration: "3 days", audience: "Pilots, crew members" },
  { name: "Flight Critical Care Paramedic", duration: "8 days", audience: "Advanced paramedics" },
  { name: "Simulator Proficiency Training", duration: "Flexible", audience: "Pilots (all levels)" },
];

export default function TrainingPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Training Centre"
        subtitle="World-class alpine aviation and rescue training."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600"
        imageAlt="Training centre"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Course Catalogue"
            title="Professional Training Programs"
            subtitle="Our Training Centre draws on decades of real alpine rescue and transport experience. Every course is taught by active pilots and medical professionals who operate in the field."
          />
          <div className="mt-8 divide-y divide-[#E5E5E5]">
            {courses.map((c) => (
              <div key={c.name} className="py-5 grid grid-cols-1 md:grid-cols-3 gap-2 items-center">
                <h3 className="font-bold text-[#1C1C1E]">{c.name}</h3>
                <span className="text-sm text-[#C8102E] font-semibold">{c.duration}</span>
                <span className="text-sm text-[#4A4A4A]">{c.audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="Full-Motion Flight Simulator"
        body="Our state-of-the-art flight simulator replicates alpine flying conditions including high-altitude turbulence, whiteout scenarios, and engine failures. Available for initial type training, recurrency, and customized scenario work."
        image="https://images.unsplash.com/photo-1545118017-37b75f35bb69?w=1200"
        imageAlt="Flight simulator"
        reverse
      />

      <CTABanner
        title="Register for a Course"
        body="Places fill quickly. Contact our Training Centre coordinator to reserve your seat."
        ctaLabel="Enquire Now"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/training/page.tsx
git commit -m "feat: add Training Centre page with course catalogue and simulator"
```

---

### Task 14: Company / About Page

**Files:**
- Create: `src/app/company/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/company/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureSection from "@/components/ui/FeatureSection";
import CTABanner from "@/components/ui/CTABanner";

const team = [
  { name: "Marc Villeneuve", role: "Chief Pilot & CEO", bio: "40 years alpine flying. Former military helicopter instructor." },
  { name: "Elisa Fontana", role: "Head of Rescue Operations", bio: "HEMS specialist with 18 years of mountain rescue experience." },
  { name: "Thomas Krenn", role: "Chief Flight Instructor", bio: "Simulator-certified instructor and ex-commercial airline pilot." },
  { name: "Lucia Barreto", role: "Operations Director", bio: "Manages cargo, logistics, and media flight coordination." },
];

export default function CompanyPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Our Company"
        subtitle="Rooted in the Alps. Built on trust."
        image="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600"
        imageAlt="Summit Charter headquarters"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            label="Our Story"
            title="Four Decades Above the Alps"
            subtitle="Summit Charter was founded in the early 1980s by a small group of alpine pilots who believed the mountains deserved a dedicated aviation operation — one built not for profit alone, but for the communities, visitors, and industries that depend on the high alpine world."
          />
          <p className="text-[#4A4A4A] leading-relaxed max-w-3xl">
            Today, Summit Charter operates a modern fleet of EC145, H125, and H130 helicopters across four divisions: Experience, Rescue, Operations, and Training. We are EASA-certified, ISO 9001 quality-managed, and deeply committed to safety, sustainability, and service to the alpine region.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F0]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Leadership" title="Meet the Team" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {team.map((t) => (
              <div key={t.name} className="bg-white p-6">
                <div className="w-full aspect-square bg-[#E5E5E5] mb-4" />
                <h3 className="font-black text-[#1C1C1E]">{t.name}</h3>
                <p className="text-[#C8102E] text-xs font-bold uppercase tracking-widest mb-2">{t.role}</p>
                <p className="text-[#4A4A4A] text-sm">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection
        title="We're Hiring"
        body="Summit Charter is always looking for experienced pilots, rescue specialists, and aviation technicians. If you share our passion for alpine aviation and operational excellence, we want to hear from you."
        ctaLabel="View Open Positions"
        ctaHref="/company"
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200"
        imageAlt="Pilot career at Summit Charter"
        reverse
      />

      <CTABanner
        title="Get in Touch"
        body="Questions about our services, training programmes, or career opportunities? Our team is here to help."
        ctaLabel="Contact Us"
        ctaHref="/company"
        dark
      />
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/company/page.tsx
git commit -m "feat: add Company/About page with team and careers section"
```

---

### Task 15: Shop Page

**Files:**
- Create: `src/app/shop/page.tsx`

**Step 1: Build the page**

```typescript
// src/app/shop/page.tsx
import SiteLayout from "@/components/SiteLayout";
import PageHero from "@/components/ui/PageHero";
import SectionTitle from "@/components/ui/SectionTitle";

const products = [
  { name: "Summit Charter Cap", category: "Apparel", price: "CHF 45", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400" },
  { name: "Pilot Jacket", category: "Apparel", price: "CHF 220", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
  { name: "Alpine Tour Gift Voucher", category: "Vouchers", price: "From CHF 290", image: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=400" },
  { name: "Heli-Ski Package Voucher", category: "Vouchers", price: "From CHF 890", image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400" },
  { name: "Summit Charter Model Helicopter", category: "Collectibles", price: "CHF 120", image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=400" },
  { name: "Alpine Photography Print", category: "Art", price: "CHF 85", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400" },
];

const categories = ["All", "Apparel", "Vouchers", "Collectibles", "Art"];

export default function ShopPage() {
  return (
    <SiteLayout>
      <PageHero
        title="Shop"
        subtitle="Summit Charter merchandise, vouchers, and collectibles."
        image="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1600"
        imageAlt="Summit Charter shop"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle label="Store" title="Summit Charter Store" />

          {/* Category filter - visual only */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-5 py-2 text-sm font-bold uppercase tracking-widest border transition-colors ${
                  cat === "All"
                    ? "bg-[#C8102E] text-white border-[#C8102E]"
                    : "bg-white text-[#1C1C1E] border-[#E5E5E5] hover:border-[#C8102E]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.name} className="group cursor-pointer">
                <div className="relative aspect-square overflow-hidden bg-[#F5F5F0] mb-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-xs text-[#C8102E] font-bold uppercase tracking-widest mb-1">{p.category}</p>
                <h3 className="font-black text-[#1C1C1E] mb-1">{p.name}</h3>
                <p className="text-[#4A4A4A] text-sm">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
```

**Step 2: Commit**

```bash
git add src/app/shop/page.tsx
git commit -m "feat: add Shop page with product grid and category filter"
```

---

### Task 16: Final Verification

**Step 1: Run the dev server**

```bash
npm run dev
```

Expected: Server starts at `http://localhost:3004`

**Step 2: Verify all routes load without 404**

Check each route in browser:
- `/` — Home
- `/experience` — Experience hub
- `/experience/scenic-tours`
- `/experience/heli-skiing`
- `/experience/private-transfer`
- `/rescue`
- `/operations`
- `/operations/cargo`
- `/operations/aerial-media`
- `/training`
- `/company`
- `/shop`

Expected: All 12 pages render with Navbar + Footer, no console errors.

**Step 3: Check all nav links resolve**

Open Navbar dropdowns on desktop — verify every link href matches a real page.

**Step 4: Run build to catch TypeScript errors**

```bash
npm run build
```

Expected: `✓ Compiled successfully` with no type errors.

**Step 5: Final commit**

```bash
git add .
git commit -m "feat: complete Summit Charter Next.js site — 12 pages, all routes verified"
```
