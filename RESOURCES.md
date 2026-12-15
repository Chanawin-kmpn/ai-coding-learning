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
- [TanStack Router — Routing Concepts](https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts)
  Primary source for Lesson 4. Use for: root, index, layout and pathless routes, and excluding files with the `-` prefix.
- [TanStack Router — File Naming Conventions](https://tanstack.com/router/latest/docs/framework/react/routing/file-naming-conventions)
  One table of every filename token (`__root`, `index`, `route`, `_`, `-`, `$`, `()`). Use for: decoding any file in `src/routes/`.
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
- [Effect — Managing Services (v3)](https://effect.website/docs/requirements-management/services/) and [Managing Layers (v3)](https://effect.website/docs/requirements-management/layers/)
  Primary sources for Lesson 5. Use for: Context.Tag, the R slot, Effect.provide, Layer combinators, and Effect.Service with `.Default`. SPCS uses Effect v3, so avoid the /docs/v4 pages.
- [Effect — Layer Memoization](https://effect.website/docs/requirements-management/layer-memoization/)
  Use for: why a layer (e.g. the one Prisma client) is built once and shared.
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

### Planning & Design Docs
- [Design Docs at Google (Malte Ubl)](https://www.industrialempathy.com/posts/design-docs-at-google/)
  Primary source for Lesson 7. Use for: context and scope, non-goals, trade-offs, and when not to write a doc.
- [Shape Up, chapter 6: Write the Pitch (Ryan Singer)](https://basecamp.com/shapeup/1.5-chapter-06)
  Use for: the PM brief.
- [git grep docs](https://git-scm.com/docs/git-grep)
  Use for: searching `origin/main` without changing your checkout.
- [DLA Piper: Data protection laws in Thailand](https://www.dlapiperdataprotection.com/index.html?t=law&c=TH)
  A law-firm summary, not the PDPA text. Use for: knowing which questions to ask legal.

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
