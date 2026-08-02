# Graph Report - steamsec club project prod  (2026-08-02)

## Corpus Check
- 92 files · ~377,136 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 418 nodes · 797 edges · 21 communities (18 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10b94b09`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app/page.tsx
- quest.ts
- data.ts
- LoginForm.tsx
- student/page.tsx
- Student Stat Design System
- compilerOptions
- dependencies
- app/layout.tsx
- Button.tsx
- devDependencies
- SubjectCard.tsx
- demo.ts
- Product
- games/page.tsx
- eslint.config.mjs
- about/page.tsx
- Supabase setup
- next.config.ts
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `PageHeader()` - 19 edges
2. `compilerOptions` - 16 edges
3. `Panel()` - 15 edges
4. `formatInt()` - 14 edges
5. `Student Stat Design System` - 12 edges
6. `Product` - 11 edges
7. `Button()` - 10 edges
8. `createClient()` - 10 edges
9. `supabaseReady()` - 9 edges
10. `useLoadout()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `ParentSummaryPage()` --calls--> `formatInt()`  [EXTRACTED]
  app/app/parent/page.tsx → lib/format.ts
- `ParentSummaryPage()` --calls--> `getLinkedChildProgress()`  [EXTRACTED]
  app/app/parent/page.tsx → lib/game/actions.ts
- `StudentLoadoutPage()` --calls--> `useLoadout()`  [EXTRACTED]
  app/app/student/loadout/page.tsx → lib/game/loadoutStore.ts
- `StudentHomePage()` --calls--> `heatCellClass()`  [EXTRACTED]
  app/app/student/page.tsx → lib/quest.ts
- `StudentTutorPage()` --calls--> `formatInt()`  [EXTRACTED]
  app/app/student/tutor/page.tsx → lib/format.ts

## Import Cycles
- None detected.

## Communities (21 total, 3 thin omitted)

### Community 0 - "app/page.tsx"
Cohesion: 0.07
Nodes (34): StudentLoadoutPage(), EquippedMeta(), AchievementBay(), BootOverlay(), LINES, FinalCta(), LeaderboardTabs(), medal (+26 more)

### Community 1 - "quest.ts"
Cohesion: 0.11
Nodes (38): ParentSummaryPage(), StudentTutorPage(), resolved, Hero(), ProgressionStrip(), ProgressionStripProps, rarityBorder, QuestCampaign() (+30 more)

### Community 2 - "data.ts"
Cohesion: 0.09
Nodes (21): defaults, Prefs, guilds, Action, riskTone, PageHeader(), Panel(), CosmeticSlot (+13 more)

### Community 3 - "LoginForm.tsx"
Cohesion: 0.13
Nodes (18): navByRole, ProductShell(), LandingMissionClaim(), Mode, roles, Input(), InputProps, AppRole (+10 more)

### Community 4 - "student/page.tsx"
Cohesion: 0.13
Nodes (26): StudentHomePage(), LoginPage(), metadata, ClaimMissionButton(), cellClasses(), GameStat, GameStatBar(), GameStatBarProps (+18 more)

### Community 5 - "Student Stat Design System"
Cohesion: 0.07
Nodes (25): 2026-08-01 Phase 1: Marketing site, 2026-08-01 Phase 2: Landing redesign, 2026-08-02 Phase 3: Demo auth + role apps, 2026-08-02 Phase 4: Supabase + gamified OS, Deferred, Student Stat Decision Log, Chrome dial, Color (+17 more)

### Community 6 - "compilerOptions"
Cohesion: 0.07
Nodes (26): dom, dom.iterable, esnext, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts, **/*.tsx (+18 more)

### Community 7 - "dependencies"
Cohesion: 0.08
Nodes (23): motion, next, dependencies, motion, next, @phosphor-icons/react, react, react-dom (+15 more)

### Community 8 - "app/layout.tsx"
Cohesion: 0.12
Nodes (16): geist, ibmPlexMono, metadata, spaceGrotesk, columns, SiteFooter(), AppShell(), links (+8 more)

### Community 9 - "Button.tsx"
Cohesion: 0.15
Nodes (11): metadata, tiers, ranks, RanksTeaser(), Badge(), Tone, tones, Button() (+3 more)

### Community 10 - "devDependencies"
Cohesion: 0.11
Nodes (19): eslint, eslint-config-next, @eslint/eslintrc, devDependencies, eslint, eslint-config-next, @eslint/eslintrc, tailwindcss (+11 more)

### Community 11 - "SubjectCard.tsx"
Cohesion: 0.20
Nodes (11): meterClass(), SubjectCard(), SubjectCardProps, SubjectGrid(), SubjectIcon, subjectIconFor(), subjectIcons, GalaxyGrid() (+3 more)

### Community 12 - "demo.ts"
Cohesion: 0.20
Nodes (13): decodeDemoUser(), DemoRole, DemoUser, displayNameFromEmail(), encodeDemoUser(), findDemoUser(), fromBase64Url(), loadDemoUsers() (+5 more)

### Community 13 - "Product"
Cohesion: 0.17
Nodes (11): Accessibility & Inclusion, Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product (+3 more)

### Community 14 - "games/page.tsx"
Cohesion: 0.38
Nodes (3): GameCenter(), MiniGame, miniGames

### Community 15 - "eslint.config.mjs"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 17 - "Supabase setup"
Cohesion: 0.50
Nodes (3): Notes, Parent link, Supabase setup

## Knowledge Gaps
- **150 isolated node(s):** `metadata`, `pillars`, `Prefs`, `defaults`, `guilds` (+145 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button()` connect `Button.tsx` to `quest.ts`, `data.ts`, `LoginForm.tsx`, `student/page.tsx`, `app/layout.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `PageHeader()` connect `data.ts` to `app/page.tsx`, `quest.ts`, `student/page.tsx`, `games/page.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `Panel()` connect `data.ts` to `quest.ts`, `student/page.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **What connects `metadata`, `pillars`, `Prefs` to the rest of the system?**
  _150 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07265306122448979 - nodes in this community are weakly interconnected._
- **Should `quest.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10980392156862745 - nodes in this community are weakly interconnected._
- **Should `data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0858843537414966 - nodes in this community are weakly interconnected._