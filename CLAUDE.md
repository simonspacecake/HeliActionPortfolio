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
- Off-white: `#F5F5F0`
- Font: Inter (Next.js font, applied in root layout)
- Images: Unsplash URLs — replace with AI-generated assets later

## Git
- Remote: `https://github.com/simonspacecake/HeliActionPortfolio`
- Branch: `master` (not `main`)
- Commit style: `feat: add [Page] page with [key features]`
