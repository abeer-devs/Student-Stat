# Student Stat Design System

## Direction

Student Stat combines precise product telemetry with a matte CRT study terminal. Scanlines, HUD bezels, and phosphor warmth make the curriculum feel like a 90s strategy map, while sharp minimalist controls keep every state legible to teenagers and adults. The landing page proves the product by letting visitors play a tutor encounter and scroll a linked quest campaign.

## Design dials

- `DESIGN_VARIANCE: 7`
- `MOTION_INTENSITY: 7`
- `VISUAL_DENSITY: 4`

## Color

Dual theme. Tokens swap under `data-theme="dark"` / `data-theme="light"`. `--crush` is always near-black text for fills on `--signal` and `--state`.

### Dark

| Token | Value | Role |
| --- | --- | --- |
| `--void` | `#0C0B09` | Warm near-black canvas |
| `--panel` | `#14120E` | Matte product surfaces |
| `--panel-raised` | `#1C1913` | Active hover surface |
| `--line` | `#38342A` | One-pixel structure |
| `--ink` | `#EEE9DD` | Parchment primary text |
| `--muted` | `#AAA395` | Secondary text |
| `--signal` | `#D6E58A` | Actions, focus, active state |
| `--state` | `#D99A3D` | Earned XP, mastery, streaks |
| `--alert` | `#C96F54` | Attention and active learning gaps |
| `--crush` | `#0C0B09` | Text on accent fills |

### Light

| Token | Value | Role |
| --- | --- | --- |
| `--void` | `#F2EFE6` | Warm paper canvas |
| `--panel` | `#FFFCF5` | Product surfaces |
| `--panel-raised` | `#EBE6D8` | Hover surface |
| `--line` | `#CFC7B4` | Structure |
| `--ink` | `#1A1812` | Primary text |
| `--muted` | `#6D675A` | Secondary text |
| `--signal` | `#7A8A2E` | Actions (darkened for contrast) |
| `--state` | `#B8741F` | Mastery |
| `--alert` | `#B4533A` | Attention |
| `--crush` | `#12100C` | Text on accent fills |

`--signal` is the only brand interaction accent. `--state` and `--alert` are semantic and cannot be used as ambient decoration. Theme preference persists in `localStorage` under `student-stat-theme`.

## Typography

- Display: Space Grotesk
- Body and controls: Geist
- Data and measurement: IBM Plex Mono

Display sizes are stored as `--type-hero`, `--type-h2`, and `--type-h3`. Data labels use `.data-label`; monospace is reserved for values, identifiers, and state.

## Geometry

- Surface and control radius: `2px`
- Structural borders: `1px solid var(--line)`
- No decorative drop shadows
- Tabs join edge-to-edge
- Progress meters are rectangular, not pill tracks

## Layout

- Shared content width: `.section-shell`, maximum 1400px
- Hero: asymmetric 5/7 split with a playable tutor instrument
- Quest campaign: sticky map left / scrolling chapters right on desktop; stacked on mobile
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
- Global CSS no longer zeroes transition durations under reduced motion, so hover and focus remain usable

## Imagery

- Environments borrow structure from 1990s strategy maps and school computer labs, not arcade neon
- Palette stays charcoal, parchment, amber, olive, and faded rust
- Images must contain a physical route, station, or threshold that reinforces progression
- A low-opacity raster texture can unify imagery and UI; it never reduces text contrast

## Components

- `Button`: sharp border, one-line labels, 1px pressed translation
- `Input`: visible label, inline errors, muted citron focus ring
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
