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

## Artifacts

### Naidu Photography (`artifacts/naidu-photography`)
- **Kind**: React + Vite web app (static, no backend)
- **Preview path**: `/`
- **Stack**: React 19, Vite, Tailwind CSS v4, wouter routing, TanStack Query, Lucide icons
- **Theme**: Cinematic dark (black/charcoal + yellow-400 gold accents, Playfair Display + Josefin Sans fonts)
- **Pages**: Home, About, Portfolio (filterable gallery), Services, Contact
- **Content**: `public/content.json` — fetched at runtime by `src/lib/content.ts` `useContent()` hook
- **Images**: All in `public/img/` (hero, portfolio gallery, service icons, breadcrumb bg)
- **Business**: Naidu Photography, Atchuthapuram, Visakhapatnam | +91 9502004542 / 7659916273
- **Workflow**: `artifacts/naidu-photography: web`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
