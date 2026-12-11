---
title: Running checks in the Vibe Kanban workspace
tags: [tooling, vitest, environment, task:16a7-add-highlighting]
updated: 2026-12-11
---

# Running checks locally (VK workspace hosts)

- **Fresh worktrees have no `node_modules`.** Run
  `pnpm install --frozen-lockfile` (about 4 minutes). It may add `@pnpm/exe`
  to `pnpm-lock.yaml`. Revert that churn before committing.
- **Vitest needs a config workaround on this host.** `apps/client/vitest.config.ts`
  passes `execArgv: ['--no-webstorage']`, and the host's Nix
  `nodejs-slim 24.15` rejects that flag. Workers die with "bad option" or
  `ERR_WORKER_INVALID_EXEC_ARGV`. Workaround: copy the config with the flag
  replaced by `--no-experimental-webstorage` (for example to
  `vitest.local-tmp.config.ts`), run `npx vitest run -c <copy>`, and don't
  commit the copy.
- **Tests that fail on `main` too** (as of 2026-12-11), on this host only:
  - `collaboration-view-retention.test.ts`, which spawns node with
    `--no-webstorage`
  - `public-form-imports.test.ts`, a 5s timeout
- **Client `tsc --noEmit`** resolves `@docmost/editor-ext` through
  `dist/`. Build it first with `cd packages/editor-ext && npx tsc --build`.
- **Client ESLint** fails to load here
  (`@tanstack/eslint-plugin-query` is missing from `apps/client/node_modules`).
  Rely on CI for lint.
- **Git identity**: no global identity is configured. Pass one per commit
  with `git -c user.name=... -c user.email=...` instead of changing config.
