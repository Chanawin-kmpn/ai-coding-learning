# User asked for a deep dive into Services and Layers before Hono → Effect

On 2026-12-10, right after Lesson 4 was created, the user asked: "Show me how a Hono route handler calls an Effect service, but first explain/deep-teach me about service and layer: what is it and why use it." They asked for the *why* before the *how*. That fits their mission of understanding the code rather than copying patterns. This lesson came before Lesson 4's results were reported, and before search params.

Lesson 5 (Services & Layers) covers dependency injection (compared with prop drilling and Lesson 4's route context), `Effect.Service`, the R slot as "a to-do list", `Layer<Out, Error, In>`, `.Default`, `utils/layer.ts` (`mergeAll` / `provide` / `provideMerge`), and the request path `index.ts → effectMiddleware(MainLayer) → controller program → c.get('effect').run → provide + runPromise`.

Findings from the repo that matter for teaching:
- **Lesson 3 contained wrong names**: `PrismaService`, `TemporalService`, `Context.Tag` + `AppointmentServiceLive`, and `namespace Appointment`/`AppError`. A correction banner was added. Earlier lessons may have been written without checking the repo (Lesson 1 mentions `customer-web`, but the apps are spcs-web, spcs-api and thaipost-web). **Check every code reference against the real repo.**
- spcs-api has two DI styles mid-migration: tsyringe (`@singleton`, `container.resolve`, `better-result`), in 8 files, and `Effect.Service`, in 9 files. Which one new code should use is a question for the team.
- `middlewares/effect.ts` uses `Layer<any,any,any>` and `runPromise as any`, so a service missing from `MainLayer` compiles but fails when a request comes in.
- A probable real bug: `external/[sourceIdentifier]/stations/controller.ts` calls `c.req.param('souceSlug')`, but the router mounts `/:sourceSlug/stations`. This is left as a "spot the bug" exercise, so the user can find it themselves and confirm with a teammate.

**Implications:** The user wants conceptual depth ("why") on backend architecture. They haven't written Effect code yet, so the next backend step should have them write a small service and wire it into `layer.ts`. Search params is still pending (now Lesson 6). Ask for quiz results from Lessons 4 and 5.
