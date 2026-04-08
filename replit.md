# CollabCoder Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a collaborative code editor platform (CollabCoder) with a React frontend and Express API backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (api-server)
- **Frontend**: React + Vite + TailwindCSS v4 + Wouter routing
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## CollabCoder Features

- **Auth**: localStorage-based signup/login with user management
- **Sessions**: Create, edit, delete, share code sessions (8+ languages)
- **Code Editor**: Textarea-based editor with line numbers, Tab support, Ctrl+S save
- **Chat**: Per-session real-time-style chat
- **Profile**: Edit display name, bio, avatar
- **Admin Dashboard**: Manage users and sessions (admin@collabcoder.app / admin123)
- **Routing**: Wouter SPA routing with protected/public routes

## Pages

- `/login` — Login page
- `/signup` — Signup page
- `/dashboard` — Main dashboard with session management
- `/session/:id` — Session editor with chat sidebar
- `/profile` — User profile management
- `/admin` — Admin dashboard (admin role only)

## Key Files

- `artifacts/collab-coder/src/App.tsx` — Root app with router
- `artifacts/collab-coder/src/context/AppContext.tsx` — Global state (auth, sessions, messages)
- `artifacts/collab-coder/src/pages/` — All page components
- `artifacts/collab-coder/src/components/Navbar.tsx` — Shared nav
- `artifacts/api-server/src/` — Express API server
- `lib/api-spec/openapi.yaml` — API contract
- `lib/db/src/schema/` — DB schema (Drizzle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/collab-coder run dev` — run frontend locally
