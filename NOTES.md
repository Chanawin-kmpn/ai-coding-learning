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
2. ✅ Data Flow in React: props, state, TanStack Query
3. ✅ Effect basics (taught early): A/E/R, Effect.gen, typed errors, DI
4. ✅ TanStack Router: URL → file, layouts, beforeLoad guards, Outlet (created 2026-12-10, results not yet reported)
5. ✅ Services & Layers + Hono → Effect request path (user-requested, created 2026-12-10, results not yet reported)
6. TanStack Router search params: validateSearch + Zod, Route.useSearch, navigate({ search })
7. Write your first Effect service: HolidayService-style exercise, wire into layer.ts, call from a route
8. pnpm workspaces + Turborepo: why monorepo imports work
9. TypeScript for React: types/generics tied to real component patterns
10. Prisma schema thinking: reading + designing schemas

## Teaching preferences (added 2026-12-10)
- Prefers DARK MODE for all lessons. The theme lives in assets/style.css (CSS variables). Never hard-code colors in lessons: use var(--…). Printing switches to a light palette automatically.
- The user asks for the "why" before the "how" on architecture. Give conceptual depth, with comparisons to things they already know.
- ACCURACY: Lessons 1 and 3 contained made-up names/paths. Always grep the real repo before citing code.

## Workspace facts
- SPCS repo is at D:/Developer/Softnetics/kmc/kmc-spcs (spcs-web, spcs-api, thaipost-web in apps/)
- spcs-web routes: src/routes/, with layout _auth/_sidebar/route.tsx (authGuard). `_auth` has NO route.tsx
- Shared components: assets/style.css, assets/quiz.js (MCQ via [data-quiz], free recall via .recall)
- Reference docs: reference/glossary.html (keep it updated and stick to its terms), reference/tanstack-router.html
- Lessons 1–3 still use inline quiz scripts. New lessons use assets/quiz.js
- spcs-api: Effect services in src/effect-services/ using Context.Service<T, Interface>()('Name') with static readonly layer = Layer.effect(this, make)
  NOT Effect.Service / .Default — that is WRONG. Run via middlewares/effect.ts (c.get('effect').run()).
  Layer build: src/utils/layer/index.ts (DomainServiceLayer0/1/2 staged, then MainLayer via ManagedRuntime.make).
  AppServices union type: src/utils/layer/app-services.ts. Typed errors: middlewares/app-error.ts (createAppError, _tag).
  Effect functions use Effect.fn('ServiceName.methodName')(function* (...) { ... }).
  PrismaService (not PrismaEffect) from @api/spcs/database/effect.
  Older tsyringe services in api/v1/*/service.ts + services/. Effect v3.
- Reference docs: reference/effect-services-layers.html

## Challenge track (updated 2026-12-15)
- Lesson 6 = Challenge 0. Lesson 7 = Challenge 1 part 1 (findings). Quiz results for Lessons 4-7 not yet reported.
- Next: review the user's findings page (check evidence against the repo, play the PM), then Lesson 8 = PM brief, then Lesson 9 = technical design. Templates: reference/feature-docs.html
- Search params (item 6 in the planned path) is still pending.
- The D: checkout of SPCS is far behind (7,663 commits on 2026-12-15) and has no prescription code. Read `origin/main` with git grep / git show after a fetch. Don't change the user's checkout.
- There is now an apps/customer-web, where customers see prescriptions. Older notes listing only spcs-web, spcs-api and thaipost-web are out of date.
- Finding: external GET /:appointmentId/result already returns name, indication, dosage, cautions and status. The Challenge 2 endpoint probably duplicates it. The user finds this in Lesson 7.
