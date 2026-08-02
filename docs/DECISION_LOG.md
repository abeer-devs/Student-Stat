# Student Stat Decision Log

Living record of product and design decisions. Later phases must stay consistent with these entries.

## 2026-08-01 Phase 1: Marketing site

| ID | Decision | Rationale |
|----|----------|-----------|
| D001 | Brand name on UI is **Student Stat** (not Project Omega / SteamSec) | Confirmed by stakeholders for launch surface |
| D002 | Visual system: deep navy + teal primary + gold XP + magenta progress | Derived from official logo ribbon |
| D003 | Retro = HUD / RPG motifs used sparingly; layout stays minimal school-grade | Moodboard blend: Habbo clean UI + NOKORI restraint; avoid neon arcade chaos |
| D004 | Primary CTA accent = teal; magenta reserved for progress / achievement | Prevents accent overload; logo arrow maps to progression moments |
| D005 | Phase 1 = marketing + login shell only | No real auth, DB, payments, or AI API yet |
| D006 | Stack: Next.js 15 App Router, Tailwind v4, Motion, Phosphor | Greenfield defaults for RSC + modern CSS + leaf interactivity |
| D007 | Fonts: Outfit (UI) + JetBrains Mono (HUD labels only) | Friendly school feel; avoid Inter; mono for instrument aesthetic |
| D008 | Login submit uses a waitlist success pattern | No backend; honest UX for early access |
| D009 | Pricing labeled early access / placeholder | Numbers not finalized |

## 2026-08-01 Phase 2: Landing redesign

Phase 2 replaces the visual system from D002, D003, D004, and D007. Product truth and routes remain unchanged.

| ID | Decision | Rationale |
| --- | --- | --- |
| D010 | UI palette uses void, paper-white ink, chartreuse signal, amber mastery, and rose attention | Color now communicates action or learning state instead of ambient brand decoration |
| D011 | Surfaces and controls use a 2px maximum radius, one-pixel rules, and no decorative shadows | Removes the soft component-library appearance |
| D012 | Typography uses Space Grotesk, Geist, and IBM Plex Mono | Separates display voice, reading voice, and measurement data |
| D013 | Skill graph is the single signature animation | Concentrates craft in the product's unique mechanism |
| D014 | Process content is a functional learning-state rail | Sequence numbering now communicates state instead of decorating a three-card row |
| D015 | Marketing demonstrations are explicitly labeled illustrative | Prevents synthetic product data from reading as customer evidence |
| D016 | The proof strip is removed | The hero now demonstrates the mechanism directly |
| D017 | The palette shifts from bright chartreuse and rose to parchment, muted citron, amber, and rust | Keeps semantic contrast while removing the remaining neon-adjacent tone |
| D018 | Matte learning environments appear in the hero and quest corridor | Gives the product a memorable retro world without turning cards into decoration |
| D019 | The quest corridor becomes the primary scroll-authored moment | Scroll now communicates movement through a curriculum instead of adding generic reveal effects |
| D020 | Landing becomes a playable tutor encounter plus linked quest campaign | Removes repeated dashboard sections and makes gamification behavioral |
| D021 | Full-page sticky scroll traps are banned; desktop uses a sticky side map only | Keeps progression readable without trapping the page |
| D022 | Shared quest and motion modules own illustrative state and timing | Prevents duplicate skill graphs and one-off animation values |
| D023 | Chapter tracking uses a thin scan band and lowest visible index, not intersection ratios | Ratio sorting only saw entries that crossed a threshold, so stale chapters won and several cards read as active at once |
| D024 | The campaign carries a chapter selector, run XP meter, and badge vault | Progression reads as a playable run instead of a scroll narration, and each chapter pays out visibly |
| D025 | The chapter column is kept taller than the sticky panel | Sticky positioning is bounded by its grid area, so equal column heights left the map with no travel |
| D026 | Theme is token-driven with a nav toggle; accent fills use `--crush` for text | Light mode keeps the same materials without breaking citron/amber contrast |
| D027 | Combo, daily mission, heat week, and chapter loot join the playable surface | Gamification stays product-state, not neon decoration |
| D028 | Retro is amplified via CRT overlay, HUD corner bezels, and phosphor raster, not a new palette | Same materials and layout; the page reads like a matte CRT study terminal |

## Deferred

- Real authentication & authorization
- Student / teacher / parent dashboards
- AI tutor API, curriculum engine, payments
- Offline sync, localization beyond English
