<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Project

- `open-daycare` is a Spanish-language daycare ↔ parent app. `app/` is still the `create-next-app` starter; the real UI has not been built yet.
- `references/pantallas/*.dc.html` are standalone design mockups (custom `<x-dc>` elements rendered by `support.js`), **not** app code. Port their markup and visuals into React + Tailwind; never import `support.js` or the `.dc.html` files into `app/`.
- `references/pantallas/index.dc.html` indexes every screen; `references/screenshots/*.png` are extra visual references.
- UI copy is Spanish and the palette is warm/pastel; match the mockups instead of inventing English strings.

## Next.js 16 notes

Version-matched docs are bundled in `node_modules/next/dist/docs/`. Read the relevant guide before writing App Router code; do not trust pre-16 patterns.

- **Cache Components + Partial Prefetching are enabled** in `next.config.ts`. This is the newer caching model:
  - Cache async data/UI with `"use cache"` plus `cacheLife(...)`.
  - Uncached async data must sit under `<Suspense>`; reading `cookies()`, `headers()`, or uncached `fetch` outside Suspense fails prerendering with a blocking error.
  - Dev/build errors offer `[stream]`, `[cache]`, `[block]` fixes — apply one instead of disabling caching. `next build --debug-prerender` keeps checking other routes after a failure.
- `PageProps` / `LayoutProps` are global route helpers (see `app/layout.tsx`); don't import them or hand-write those prop types.
- The two managed blocks above are rewritten by `next dev`; keep them and commit `AGENTS.md` with your changes.

## Commands

- `npm run dev` / `npm run build` / `npm run lint` (ESLint flat config with `eslint-config-next`).
- No test suite and no typecheck script: run `npx tsc --noEmit` to typecheck.
- npm only (`package-lock.json`); `@/*` maps to the repo root.

## Tooling

- Tailwind v4 runs through the `@tailwindcss/turbopack` loader declared in `next.config.ts` (`turbopack.rules`), not `@tailwindcss/postcss`. Keep `@import "tailwindcss"` and add design tokens in `app/globals.css` via `@theme`.
- Context7 and Playwright MCP are configured in `opencode.json`; use Context7 for current library/API docs. Put all Playwright screenshots and logs in `.playwright-mcp/` (gitignored).
- `.agents/skills/spec` and `spec-impl` are opt-in spec-driven skills (`disable-model-invocation`). Use them only when the user asks; specs go in `specs/` and are written in the request's language. `spec-impl` creates a branch per spec by default.
- `.opencode/agents/spec-verifier.md` defines the `spec-verifier` agent (`mode: all`). It verifies and fixes spec acceptance criteria using code evidence, Context7, and Playwright; it only updates the spec's acceptance checkboxes and must not perform Git mutations.
- `/spec-verifier NN-slug`, defined in `.opencode/commands/spec-verifier.md`, runs that agent against a spec after implementation. It accepts the spec number, slug, or path and stores visual evidence in `.playwright-mcp/`.


## Reglas de código
- Usar codigo limpio, nombres , funciones variables etc en inglés.