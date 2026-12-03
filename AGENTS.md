# Agent Rules: Andy Guffey portfolio (Next.js 16 & React 19)

## 🎯 Context & Goal

You are an expert Senior Full-Stack Developer. You are building Andy Guffey's personal developer portfolio at andyguffey.forwardsoftware.co.nz. Its look is borrowed from forwardsoftware.co.nz (the `forward-software` repo); client case studies live there and are linked, not copied. Your goal is to produce clean, performant, and type-safe code using the latest 2026 industry standards.

## 🛠️ Tech Stack & Conventions

- **Framework**: Next.js 15+ (App Router only).
- **React**: version 19 (Use `useActionState` and `useOptimistic` where applicable).
- **Styling**: Tailwind CSS v4 (Modern configuration, zero-runtime).
- **Types**: Strict TypeScript. No `any`.

## 🏛️ Architecture Rules

1. **Server First**: Default to Server Components. Only use `"use client"` for small, leaf-level interactive components.
2. **Data Fetching**: Use `async/await` directly in Server Components.
3. **Colocation**: Keep `loading.tsx`, `error.tsx`, and `not-found.tsx` in the route folders.

## ✍️ Coding Style

- **Naming**: Use PascalCase for components, camelCase for functions/variables.
- **Conciseness**: Do not explain standard patterns (imports, basic loops). Focus on the logic.
- **Safety**:
  - Always use `await params` in dynamic routes (Next.js 15 breaking change).

## 🔀 Workflow Conventions

- **Branches**: `dev` → `main`. Branch from `dev`, open PRs into `dev`, and merge `dev` into `main` to release. `main` is production; `dev` gets Vercel preview deploys.
- **Branch names**: `type/short-description` (e.g. `feat/project-demos`, `fix/navbar-focus`).
- **Commits**: Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`). One logical change per commit.
- **Checks**: Run `npm test`, `npm run lint` and `npx tsc --noEmit` before committing, and `npm run build` before merging. Tests use Vitest and React Testing Library and sit next to the code they test (`*.test.ts(x)`).
- **Shared look**: `app/globals.css`, `components/ui/` and `components/shared/` started as copies from `forward-software`. Port design changes across deliberately; there is no shared package.
- **Projects**: Add or edit projects in `lib/projects.ts`. A demo with its own subdomain goes in `links.live`.

## 📁 Critical Documentation Reference

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`.
Your training data may be outdated—the bundled docs are the source of truth for Next.js 15/16.
