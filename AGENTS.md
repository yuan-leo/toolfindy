# Tool Findy | Dot and Codex

## Start here

- Inspect `git status -sb`, `git branch -vv` and the diff before editing. This workspace can have untracked standalone sources and a different local HEAD from GitHub. Do not reset, stage everything or treat a dirty tree as a failed release.
- Node.js >=22.13 (verified on 24), npm scripts, React 19, strict TypeScript, Tailwind 4. Use existing dependencies. In a clean checkout with `package-lock.json`, run `npm ci`. Do not replace a working pnpm install or regenerate both lockfiles.
- `app/InventoryApp.tsx` is shared. `lib/local-store.ts` owns IndexedDB, history, snapshots and JSON restore. Use synthetic fixtures on a disposable origin/profile. Never test a restore, deletion, Google authorization or sync against a real inventory or spreadsheet.

## Run and check from the project root

| Target | Commands | What to verify |
| --- | --- | --- |
| Web / Cloudflare Worker | `npm run dev` for development; `npm run build`, then `npm test` | vinext + Vite compile `worker/index.ts`. Tests import `dist/server/index.js`; stale output can hide a regression. |
| Mobile web / Windows portable | `npm run build:mobile-web` | Vite creates `mobile-dist/`. This is web content, not an Android APK. `portable-windows/` is a packaging template, not a populated launcher. |
| Single-file offline | `npm run test:standalone` (builds before testing), or `npm run build:standalone` alone | Exactly `standalone-dist/Tool-Findy-Standalone.html`. The classic inline script must run after `#root`, with no network assets, Sheets/OAuth or service-worker startup. |
| Static checks | `npm run lint`, then `npm exec --offline -- tsc --noEmit --incremental false` | Both must pass. Fix source rather than generated output. |

Builds replace their output directories. Use a disposable source copy when a prior HTML deliverable or uncommitted build needs to survive. Keep the Vite standalone mode and database name `tool-findy-standalone-inventory` separate from `findry-inventory`. Do not commit caches, exports, credentials or build products without a specific release request.

## Handoff checks

1. After changing shared code, run all three builds, both test suites and static checks. Add focused regressions for changes to startup, storage, and sorting.
2. Check desktop and a 375px viewport. Confirm Backup, Restore and Move selected are visible in standalone. Filter and arrow through locations to the final option, press Enter, then test Escape in batch add. Save a disposable item, move it, reload and check history.
3. Explicitly distinguish a double-click `file://` test from a loopback preview or a physical Android test. File storage and clipboard permissions vary by browser; keep a JSON export before moving an HTML file or switching profiles.
4. Report changed paths, exact checks, output location and unverified steps. Keep publishing and deployment separate from local verification.
