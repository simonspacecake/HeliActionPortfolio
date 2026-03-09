# Summit Charter — HeliActionPortfolio

## Dev
- `npm run dev` → runs on **port 3004** with Turbopack (`next dev --turbopack -p 3004`)
- No backend, no CMS — all pages are static

## Pages (12 total)
- `/` — Home
- `/experience` → scenic-tours, heli-skiing, private-transfer
- `/rescue` — Mountain Rescue
- `/operations` → cargo, aerial-media
- `/training` — Training Centre
- `/company` — About / Careers
- `/shop` — Product grid with category filter

## Architecture
- All pages wrapped in `SiteLayout` (Navbar + Footer)
- Nav structure defined in `src/lib/nav.ts` — update here when adding pages
- Shared types in `src/lib/types.ts`
- Reusable UI components: `src/components/ui/` (Hero, PageHero, ServiceCard, CTABanner, FeatureSection, SectionTitle, StatsStrip)

## Brand
- Primary red: `#C8102E`
- Dark charcoal: `#1C1C1E`
- Mid gray: `#4A4A4A`
- Off-white: `#F5F5F0`
- Font: Inter (Next.js font, applied in root layout)
- CSS vars: `--red`, `--dark`, `--mid`, `--light` defined in `src/app/globals.css`
- Images: Unsplash URLs — replace with AI-generated assets later
- `next.config.ts` allows `images.unsplash.com` + `plus.unsplash.com` as remote domains

## Git
- Remote: `https://github.com/simonspacecake/HeliActionPortfolio`
- Branch: `master` (not `main`)
- Commit style: `feat: add [Page] page with [key features]`

## Docs
- Design: `docs/plans/2026-03-07-summit-charter-design.md`
- Implementation plan: `docs/plans/2026-03-08-summit-charter-implementation.md`
- Session log: `docs/session-log.md`
