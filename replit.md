# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### C60 Mixer Product Page (`artifacts/c60-product-page`)
- **Type**: React + Vite, served at `/`
- **Purpose**: Premium product page for the CemenTech C60 Volumetric Concrete Mixer
- **Stack**: React, Tailwind CSS v4, Framer Motion, Rajdhani/Inter fonts
- **Key components**:
  - `src/components/TechVisual.tsx` — CSS-animated holographic ring visualization (hero right-side)
  - `src/components/sections/Hero.tsx` — Parallax hero with animated content + TechVisual
  - `src/components/sections/Navbar.tsx` — Sticky blur navbar with underline hover animations
  - `src/components/sections/Stats.tsx` — Animated scroll-triggered counters
  - `src/components/sections/Features.tsx` — Hover-lift cards with icon animations
  - `src/components/sections/HowItWorks.tsx` — Interactive 3-step system with animated dashboard panel
  - `src/components/sections/Comparison.tsx` — Spring-animated checkmark comparison table
  - `src/components/sections/Specs.tsx` — Tabbed specs display
  - `src/components/sections/UseCases.tsx` — Image cards with hover zoom + overlay reveal
  - `src/components/sections/CTA.tsx` — Full-width orange CTA with glow buttons
  - `src/components/sections/Footer.tsx` — Contact info and navigation
- **Images**: Real C60 truck photos imported via `@assets` alias from `attached_assets/`
