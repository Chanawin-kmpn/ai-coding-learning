# Data Flow and Effect lessons completed; next is TanStack Router

On 2026-12-10 the user reported finishing Lesson 2 (Data Flow in React: props down, events up, useState vs useQuery, invalidation) and Lesson 3 (Effect: the A/E/R slots, Effect.gen/yield*, typed errors, dependency injection through `yield* Service`). They said both went well (about 80% or more on the quizzes). Lesson 3 was taught out of the planned order (Effect came before TanStack Router).

When asked about their current work focus, the user picked "Both / not sure", so the teacher chooses from the plan.

**Implications:**
- Lesson 4 covers TanStack Router, scoped tightly to finding the file for a URL, plus layouts, `beforeLoad` guards and `<Outlet />`. Search params come in Lesson 5, because `validateSearch` and `Route.useSearch()` appear in almost every spcs-web page.
- Lesson 4 opens with warm-up questions on Lessons 2 and 3. Keep spacing back to earlier lessons in future lessons.
- Effect has only been read, never written. A later backend lesson ("how a Hono route calls an Effect service") should get the user writing Effect code.
- Lesson 2 cites `apps/spcs-web/src/routes/_auth/admin/users/index.tsx`, which does not exist in the current repo (the users pages are now under `_auth/_sidebar/account-management/users/`). Check real paths before citing them.
