# SPCS Codebase — Learning Resources

## Knowledge

### TypeScript
- [TypeScript Handbook (official)](https://www.typescriptlang.org/docs/handbook/intro.html)
  The authoritative reference. Use for: understanding types, generics, utility types, type narrowing.
- [Total TypeScript by Matt Pocock](https://www.totaltypescript.com/tutorials)
  Highest-quality interactive TypeScript course. Use for: building intuition through exercises, generics deep-dives.

### React & TanStack
- [React docs (react.dev)](https://react.dev/learn)
  Official React docs. Use for: components, hooks, state, effects.
- [TanStack Router docs](https://tanstack.com/router/latest/docs/framework/react/overview)
  Use for: file-based routing, loaders, search params in spcs-web.
- [TanStack Query docs](https://tanstack.com/query/latest/docs/framework/react/overview)
  Use for: data fetching, caching, mutations in spcs-web.

### Hono (HTTP Framework)
- [Hono docs](https://hono.dev/docs/)
  Lightweight web framework used in spcs-api. Use for: routing, middleware, validation.

### Prisma (ORM)
- [Prisma docs](https://www.prisma.io/docs)
  Use for: understanding schema, migrations, queries against PostgreSQL.

### Effect (Functional TypeScript)
- [Effect docs](https://effect.website/docs/getting-started/introduction/)
  Advanced library for composing async/error-prone code. Use for: understanding how the API layer handles errors and async pipelines.
- [Effect crash course (YouTube, Michael Arnaldi)](https://www.youtube.com/watch?v=PxIBWjiv3og)
  Best introductory video. Use for: getting mental model before reading code.

### Monorepo (pnpm + Turborepo)
- [pnpm workspaces docs](https://pnpm.io/workspaces)
  Use for: understanding how packages/apps reference each other.
- [Turborepo docs](https://turbo.build/repo/docs)
  Use for: understanding build pipeline and caching.

### OpenAPI & Zod
- [Zod docs](https://zod.dev/)
  Schema validation library. Use for: understanding runtime type checking in the API.

### Temporal (Workflow Orchestration)
- [Temporal TypeScript SDK docs](https://docs.temporal.io/develop/typescript)
  Use for: understanding the temporal-worker app.

### OpenFGA (Authorization)
- [OpenFGA docs](https://openfga.dev/docs)
  Use for: understanding permission checks (`@repo/openfga`).

### OpenTelemetry (Observability)
- [OpenTelemetry concepts](https://opentelemetry.io/docs/concepts/)
  Use for: understanding traces, metrics, and logs in the codebase.

## Wisdom (Communities)

- [TypeScript Discord](https://discord.com/invite/typescript)
  High-quality TypeScript discussion. Use for: specific type questions.
- [Effect Discord](https://discord.gg/effect-ts)
  Official Effect community. Use for: Effect-specific questions — very responsive.
- [TanStack Discord](https://discord.com/invite/WrRKjPJ)
  Use for: TanStack Router/Query questions.
- [r/typescript](https://reddit.com/r/typescript)
  Good for general TypeScript questions and patterns.

## Gaps
- No good beginner resource found yet for understanding how gRPC fits into this specific architecture.
