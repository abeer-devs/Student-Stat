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

## 2026-08-02 Phase 3: Demo auth + role apps

| ID | Decision | Rationale |
| --- | --- | --- |
| D029 | Auth is browser demo session (cookie + local registry), not a real IdP | Unlocks Operate UIs without blocking on backend |
| D030 | Three role apps under `/app/{student,teacher,parent}` with distinct IA | Matches product audiences; middleware enforces role boundaries |
| D031 | Shared illustrative dataset in `lib/demo` feeds student, teacher, and parent views | Keeps numbers coherent across roles without claiming live school data |
| D032 | Teacher transparency = roster reach + topic heat + student trajectory | Surfaces “where students are” before customization or predictive tooling |
| D033 | Login waitlist success is replaced by enter-app redirect | Phase 3 is an operable shell, not early-access capture |

## 2026-08-02 Phase 4: Supabase + gamified OS

| ID | Decision | Rationale |
| --- | --- | --- |
| D034 | Supabase Auth + Postgres own profiles and student game state | Replaces demo cookies with a real backend while keeping the existing `/app` IA |
| D035 | Gamification chrome on landing, login, student, and parent only | Teacher stays transparency/analytics; game language would distract from class signal |
| D036 | Signup trigger seeds student_progress, mission, and starter badges | First login is not an empty void |
| D037 | Landing stays playable client-side; signed-in tutor clears sync via server actions | Marketing remains usable without credentials; accounts persist XP |
| D038 | Retro HUD refs translated to matte CRT with 33% accent budget | Matte-first; accents stay flat fills |
| D039 | Dual CRT + synthwave tokens introduced | Later superseded for primary role by D042 |
| D040 | Soft teacher campaign: season strip + class climb by mastery | Teachers stay transparency-first; no personal XP/crystals HUD |
| D041 | Titles, leaderboards, games stay illustrative + localStorage loadout | School sync and live boards deferred |
| D042 | Primary accent is muted purple (`--signal`); olive is `--phosphor-lit` | Purple retro primary in dark and light; CRT olive reserved for mastery meters |
| D043 | Subject galaxies use Phosphor marks, not stock photography | Picsum planets were unrelated and broke product honesty |
| D044 | Accent budget ~40% flat fills; HUD scan / LIVE / live corners amp | Louder arcade CRT without outer neon blooms |
| D045 | Synthwave secondary remap + ~55% game-surface neon | Hotter purple/cyan dual neon; magenta-rose/amber/mint support; dual nebula + inset neon-edge |
| D046 | Arcade secondary cast + heat ramp | Lime / coin gold / hot magenta / electric cyan; 14-day heat = cyan→magenta |
| D047 | Scrap amber; FE-inspired secondary cast | `--state` = electric periwinkle; secondaries = lime · periwinkle · magenta · cyan only |
| D048 | Dual-audience chrome dial soft/play | Quieter global CRT; teacher/parent soft; student + live CRT play; radius 4px; human labels |

## Deferred

- Real AI tutor API, curriculum engine, payments
- School-wide live leaderboards, boss battles, paid cosmetics
- Multi-class compare, custom skill-tree builders, push notifications
- Teacher class membership tables replacing illustrative roster
- Playable mini-game engines (cards deep-link only)
- Offline sync, localization beyond English
