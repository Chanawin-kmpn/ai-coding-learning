# Challenge 0: Effect Request Lifecycle — Started

User is working through Challenge 0 from Challenge.md: mapping the full request lifecycle through Hono → Effect middleware → service layer → Prisma → response. This is the foundation challenge — understanding it makes every other file in spcs-api readable.

The five key files: `middlewares/effect.ts`, `middlewares/app-error.ts`, `utils/layer/index.ts`, `utils/layer/app-services.ts`, and one prescription controller endpoint.

**Implications:** Challenge 0 must be completed before Challenge 2 (adding a prescription endpoint). Challenge 1 is now the investigation and docs; the two were reordered on 2026-12-15 (see record 0006). The "done when" checklist is the five questions — specifically question 5 (which three files to edit when adding a new service) is the practical test of whether the architecture is understood.
