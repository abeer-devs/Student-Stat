# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students who need focused help while learning, teachers who need actionable class signals, and parents who need clear progress summaries without dashboard overload.

## Product Purpose

Student Stat is an AI tutoring companion that uses Socratic guidance, adaptive explanations, practice state, and earned game mechanics to help students build durable understanding. Success means students can see and feel progress while teachers and parents can understand where support is needed.

## Positioning

Student Stat connects tutoring conversations directly to a living skill graph. Hints, confidence, mistakes, revision, XP, and mastery all describe the same learning state instead of existing as separate decorative features.

## Operating Context

Students use short study sessions and revision loops. Teachers inspect class mastery, assign work, and prepare interventions. Parents review habit and progress summaries. The marketing surface must make this shared system legible to all three audiences.

## Capabilities and Constraints

- Socratic AI tutor with progressive hints and multiple explanation styles
- XP, streaks, badges, titles, seasons, and skill-tree progression tied to learning state
- Illustrative leaderboards, game center, and subject galaxies on marketing + student OS
- Student, teacher, and parent views
- Marketing site currently uses Next.js 15, React 19, TypeScript, Tailwind CSS 4, Motion, and Phosphor Icons
- Supabase Auth + Postgres for profiles and student game state (missions, badges, progress)
- Local loadout store for equipped title and guild until profile columns expand
- Role app shells under `/app`; teacher soft campaign (class climb) without personal game HUD
- Payments and live AI services are not implemented in this phase
- Demonstration data on marketing and unlinked parent views is illustrative and must not be presented as measured customer evidence

## Brand Commitments

- Product name: Student Stat
- Preserve the existing ribbon-S logo mark
- Voice: precise, encouraging, calm, and specific
- Learning should feel like progression rather than homework
- Gamification must represent earned learning state rather than decorative rewards

## Evidence on Hand

- Existing logo at `public/brand/logo.png`
- Existing landing-page product copy and information architecture
- No verified customer logos, testimonials, benchmarks, or finalized prices

## Product Principles

1. Guide reasoning before giving answers.
2. Make progress visible and earned.
3. Reduce noise for every role.
4. Keep motivation in service of mastery.
5. Never fabricate educational or commercial proof.

## Accessibility & Inclusion

The web experience must support keyboard navigation, reduced motion, responsive use down to 375px, semantic structure, and WCAG AA color contrast.
