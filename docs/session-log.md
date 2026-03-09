# Session Log

## 2026-03-09 — Session 2: Setup & Documentation

**Work done:**
- Created GitHub remote repo with `gh repo create HeliActionPortfolio --public` and pushed all commits
- Created `CLAUDE.md` with project architecture, brand tokens, page map, and git conventions
- Updated implementation plan and design doc with completion status

**Discoveries / gotchas:**
- No git remote was configured after initial scaffold — must add with `gh repo create` or `git remote add`
- Branch is `master` (not `main`) — created by default during initial `git init`
- `gh repo create --source . --remote origin --push` is the fastest single-command approach to create + connect + push

**Pending:**
- Replace Unsplash placeholder images with AI-generated alpine/aviation imagery

---

## 2026-03-08 — Session 1: Full Build

**Work done:**
All 15 tasks from the implementation plan completed in one session:

| Task | Commit |
|------|--------|
| Scaffold Next.js 15 project | `3243204` |
| Nav data & shared types | `354a317` |
| Navbar with dropdown + mobile toggle | `97edaf6` |
| Footer with nav columns | `42c18dc` |
| SiteLayout + reusable UI components | `eaf2f87` |
| Home page (hero, stats, services, CTA) | `7cf9a4a` |
| Experience hub | `a31fa56` |
| Alpine Scenic Tours page | `b784507` |
| Heli-Skiing page | `b86302e` |
| Private Transfer page | `d09f495` |
| Mountain Rescue page | `bea728b` |
| Operations hub + Cargo + Aerial Media | `3a9dfea` |
| Training Centre page | `4193919` |
| Company / About page | `1129496` |
| Shop page with category filter | `457da4c` |

**Architecture confirmed:**
- All pages use `SiteLayout` wrapper → Navbar + Footer
- Reusable components: `Hero`, `PageHero`, `ServiceCard`, `CTABanner`, `FeatureSection`, `SectionTitle`, `StatsStrip`
- Nav centralised in `src/lib/nav.ts` — add new pages here first
- CSS custom properties (`--red`, `--dark`, `--mid`, `--light`) defined in `globals.css`
- `next.config.ts` allows `images.unsplash.com` and `plus.unsplash.com` as remote image domains
