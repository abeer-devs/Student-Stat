# Student Stat Design System

## Direction

Student Stat is a **dual-audience study instrument**: precise matte structure for teachers and parents, light arcade reward chrome for students — one violet CRT brand, two intensities via `data-chrome="soft" | "play"`.

Muted purple is the primary interaction accent. Secondaries: arcade lime mastery, electric periwinkle XP/streaks, hot magenta attention, electric cyan scan/guild. No amber.

**Accent budgets**
- Soft / operate (teacher, parent, marketing shell): ~25% color / 75% matte
- Play (student app, live CRT panels, GameStatBar): ~40% color / 60% matte

Hard neon edges only (1px cyan/violet offset). Banned: soft outer blooms, gradient display text, glassmorphism. Subject tracks use Phosphor marks, not stock photography.

## Design dials

- `DESIGN_VARIANCE: 6`
- `MOTION_INTENSITY: 5`
- `VISUAL_DENSITY: 4`

## Chrome dial

| Value | Who | Behavior |
| --- | --- | --- |
| `soft` | Default on `<body>`; teacher + parent `ProductShell` | No HUD scan sweeps, muted LIVE dots, no nebula wash, quieter live frames |
| `play` | Student `ProductShell`; live `CrtPanel`; `GameStatBar` | Scan, LIVE, dual nebula, lit matte frames — escapes soft ancestors |

## Color

Dual theme. Tokens swap under `data-theme="dark"` / `data-theme="light"`. `--crush` is always near-black text for fills on `--signal` and `--state`.

### Dark

| Token | Value | Role |
| --- | --- | --- |
| `--void` | `#04030C` | Deep violet void |
| `--panel` | `#0B0916` | Matte HUD surfaces |
| `--panel-raised` | `#16122A` | Hover / raised HUD |
| `--line` | `#6A5C8A` | Violet structure lines |
| `--ink` | `#F3ECFB` | Cool parchment text |
| `--muted` | `#B0A0C8` | Secondary / labels |
| `--signal` | `#C4A8F2` | Primary CTA, LIVE, rare |
| `--phosphor-lit` | `#5DFF7A` | Mastery meters, uncommon (arcade lime) |
| `--state` | `#9B8CFF` | XP / streaks / epic (electric periwinkle) |
| `--alert` | `#FF3D9A` | Attention / mythic / heat-hot (hot magenta) |
| `--synth` | `#D4BCF8` | Companion violet |
| `--synth-hi` | `#2EF0FF` | Guild / you / heat-warm (electric cyan) |
| `--crush` | `#04030C` | Text on accent fills |

### Light

| Token | Value | Role |
| --- | --- | --- |
| `--void` | `#E8E0F6` | Cool violet paper |
| `--panel` | `#F4EEFC` | Surfaces |
| `--panel-raised` | `#D8CCEE` | Hover |
| `--line` | `#9E8AC0` | Structure |
| `--ink` | `#140E22` | Primary text |
| `--muted` | `#5E5080` | Secondary |
| `--signal` | `#6342A8` | Primary CTA (AA) |
| `--phosphor-lit` | `#1A8A3A` | Mastery lime |
| `--state` | `#4F3FBA` | XP periwinkle |
| `--alert` | `#C01868` | Attention / heat-hot |
| `--synth` | `#7350B8` | Companion violet |
| `--synth-hi` | `#0A7A8C` | Cyan highlight / heat-warm |
| `--crush` | `#0E0A18` | Text on fills |

`--signal` is the brand interaction accent. Secondary HUD cast: lime · periwinkle · magenta · cyan. Amber is retired. 14-day heat ramps cyan → magenta. Theme persists under `student-stat-theme`.

## Typography

- Display: Space Grotesk
- Body and controls: Geist
- Data and measurement: IBM Plex Mono

Display sizes are stored as `--type-hero`, `--type-h2`, and `--type-h3`. Use human sentence case for panel titles and page meta. Reserve uppercase mono (`.data-label`) for measurement labels and live instrument chrome — not for teacher cohort headings.

## Geometry

- Surface and control radius: `4px` (`--radius-sm` / `--radius-md`)
- Structural borders: `1px solid var(--line)`
- No decorative drop shadows or outer neon blooms
- Tabs join edge-to-edge
- Progress meters are rectangular matte tracks (`.matte-meter` defaults to olive phosphor; `.is-signal` / `.is-state` / `.is-alert` override). `.pixel-meter` stays olive phosphor.

## Layout

- Shared content width: `.section-shell`, maximum 1400px
- Hero: asymmetric 5/7 split with a playable tutor instrument
- Quest campaign: sticky map left / scrolling chapters right on desktop; stacked on mobile
- Login: Mission Control — matte `GameStatBar`, CRT auth panel, thin side gauges
- Landing OS: TitleVault, AchievementBay, SeasonStrip, LeaderboardTabs, GameCenter, GalaxyGrid, RanksTeaser
- Student home: loadout card with side gauges; Path: subject galaxies; Ranks / Titles / Games / Loadout routes
- Teacher: soft campaign health + class climb (no personal loot HUD)
- Roles and final CTA close after product proof
- Mobile collapses to one column at 768px without preserving desktop asymmetry

## Motion

- Shared tokens live in `lib/motion.ts`
- Standard reveal: 180-220ms with `cubic-bezier(0.16, 1, 0.3, 1)`
- Hover feedback: border or text color changes, no lift or bloom
- Signature moment: quest campaign chapter visibility drives map path, active node, and tutor copy
- Hero motion is entrance plus interactive state, not continuous parallax
- No full-page sticky scroll traps; sticky side panels only on desktop
- Every animation honors `prefers-reduced-motion`

## Imagery

- Environments borrow structure from 1990s strategy maps and school computer labs
- Palette: violet void, purple primary, lime mastery, periwinkle XP, magenta/cyan neon — soft operate / play amp
- Subject tracks use Phosphor icons — never stock photo placeholders
- Hero/quest photography must show a physical route, station, or threshold
- Low-opacity raster + nebula wash unify UI; never reduce text contrast
- HUD scan lines and LIVE dots are flat phosphor accents, not outer glows

## Components

- `Button`: sharp border, one-line labels, 1px pressed translation
- `Input`: visible label, inline errors, muted purple focus ring
- `GameStatBar`: matte streak / XP / crystals / rank — one lit value only; live frame
- `VertGauge`: thin attribute columns; fill is the only accent
- `SubjectCard` / `GalaxyGrid` / `LoadoutCard`: matte frames; signal corners when live
- `.hud-scan`: optional top scan on CRT / loadout panels
- `SiteNav`: transparent bottom border before the hero ends, hairline after
- `QuestMap`: shared skill-path instrument for hero and campaign
- Product surfaces: header chrome, real state labels, and explicit illustrative-data disclosure

## Content rules

- No em dash characters
- No decorative section numbers or eyebrows
- No unverified benchmarks, testimonials, or customer logos
- Demonstration metrics must be labeled illustrative
- Gamification language must point to learning evidence
- Primary conversion label is always `Start free`
