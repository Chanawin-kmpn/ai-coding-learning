# Teaching Notes

## User Profile
- Not a CS graduate, not a trained SWE
- Works at Softnetics/kmc on the SPCS repo — full-stack (both spcs-web and spcs-api)
- Struggles to contribute independently and over-relies on teammates
- Primary goal: surface unknown unknowns → turn them into known unknowns → close gaps

## Skill Map (from self-report, session 1)

### Strengths
- Styling and semantic HTML — fluent (Tailwind, CSS)
- Frontend in general: more comfortable than backend

### Known Gaps
- TypeScript: basics only, not confident with types / generics
- Data flow between React components: doesn't feel confident passing data around
- Database design: doesn't have the mental model for schema thinking
- Backend business logic: struggles to translate PM requirements into code/data structures

## Teaching Preferences
- Ground every lesson in real SPCS repo files
- Full-stack role, so both frontend and backend lessons are relevant

## Skill Assessment (from Lesson 1 self-report)
- Fluent: Tailwind CSS
- Used: TypeScript, React, Vite, Zod, Prisma, PostgreSQL
- Heard: Radix UI/Base UI, Hono, Better Auth, pino, PostHog, Docker, Vitest
- Never heard: TanStack Router, TanStack Query, TanStack Form, Effect, gRPC, OpenFGA, Temporal, OpenTelemetry, pnpm workspaces, Turborepo

## Lesson Path (planned)
1. ✅ The Big Picture (architecture map)
2. ✅ Data Flow in React — props, state, TanStack Query
3. TanStack Router — file-based routing, loaders, search params
4. pnpm workspaces + Turborepo — why monorepo imports work
5. TypeScript for React — types/generics tied to real component patterns
6. Hono + Zod — API routes (they've "heard of" Hono)
7. Effect basics — functional pipelines in spcs-api
8. Prisma schema thinking — reading + designing schemas
