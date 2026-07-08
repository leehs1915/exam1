---
name: run-daechubread
description: Build, run, and drive daechubread (대추빵 가게 — a bakery storefront). Use when asked to start the app, run the frontend/worker dev servers, seed the local D1 database, take a screenshot of the UI, test the admin login, or otherwise interact with the running site.
---

Two-part app: a React/Vite `frontend` SPA calling a Cloudflare Worker
(`worker`, Hono + D1) API. Drive it by starting both dev servers, then
running the Playwright driver at
`.claude/skills/run-daechubread/driver.mjs` against the frontend's
headless-Chromium session — there is no `chromium-cli` on this
(Windows) host, so the driver is a small committed script instead of
an inline heredoc.

All paths below are relative to the repo root (`exam1/`). Commands
shown are PowerShell — this was built and verified on Windows, not
Ubuntu; there is no `apt-get` step.

## Prerequisites

- Node.js (already on PATH in this container).
- Git — only needed if absent. Verified fix on this host:
  ```powershell
  winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
  $env:PATH += ";C:\Program Files\Git\cmd"   # new shells pick it up automatically after a relogin
  ```

## Setup

```powershell
npm install
```

npm's `allow-scripts` gate blocks postinstall scripts for `esbuild`,
`sharp`, and `workerd` (needed by Vite / wrangler respectively) the
first time. Approve them once per machine:

```powershell
npm approve-scripts esbuild sharp workerd
```

Install the Playwright browser (only needed once; not a project
dependency install, a separate binary download):

```powershell
npx playwright install chromium
```

Local admin auth secrets — the worker reads `worker/.dev.vars`
(gitignored) for `ADMIN_PASSWORD_HASH` / `ADMIN_JWT_SECRET`. Without
it, `/api/admin/login` always returns 401 regardless of password.
Create it once:

```powershell
Set-Content worker\.dev.vars @"
ADMIN_PASSWORD_HASH=devpassword
ADMIN_JWT_SECRET=dev-local-jwt-secret-not-for-production
"@
```

(`ADMIN_PASSWORD_HASH` is compared with plain `===` in dev — see
`worker/src/routes/admin.ts` — so the "hash" is really just the
plaintext local password, `devpassword` above.)

## Build

No separate build step for local running (`vite`/`wrangler dev` compile
on the fly). `npm run build:frontend` exists for production bundling
but isn't needed to drive the app.

## Run (agent path)

Start both dev servers in the background, in the repo root:

```powershell
npm run dev:worker     # -> wrangler dev --local, http://127.0.0.1:8787
npm run dev:frontend   # -> vite, http://localhost:5173
```

Poll until both respond before driving:

```powershell
$ok = $false
1..30 | ForEach-Object {
  if (-not $ok) {
    try { Invoke-WebRequest http://127.0.0.1:8787/api/menu -UseBasicParsing | Out-Null; $ok = $true }
    catch { Start-Sleep 1 }
  }
}
```

The first request to `/api/menu` (and any other DB-backed route) fails
with `no such table: menu_items` until the local D1 schema is applied
— it's a fresh SQLite file per `.wrangler/state`. Apply it (idempotent
— `CREATE TABLE IF NOT EXISTS` / `INSERT OR IGNORE`, safe to re-run):

```powershell
cd worker
npx wrangler d1 execute daechubread-db --local --file=src/db/schema.sql
cd ..
```

Then drive the frontend:

```powershell
node .claude\skills\run-daechubread\driver.mjs
```

It navigates home → menu (waits for menu cards, proving the worker
API answered) → adds the first item to the cart, and takes screenshots
at each step, then prints a console-error summary. Screenshots land in
`.claude/skills/run-daechubread/screenshots/` (already gitignored via
the repo's `screenshots/` rule). Non-zero exit = a browser console
error was seen.

To exercise admin auth instead of the storefront flow:

```powershell
Invoke-WebRequest -Uri http://127.0.0.1:8787/api/admin/login -Method POST `
  -Body '{"password":"devpassword"}' -ContentType application/json -UseBasicParsing
```

returns `{"success":true,"data":{"token":"..."}}` once `.dev.vars` is
in place (see Setup).

## Run (human path)

Same two `npm run dev:*` commands, then open `http://localhost:5173`
in a real browser. Stop each with Ctrl-C in its terminal (or, for a
background task started by an agent, stop the task by its id).

## Test

No automated test runner (no Jest/Vitest config, `oxlint` is lint-only).
The root `verify.js` / `verify_delivery.js` / `verify_gallery.js` are
manual Playwright QA scripts targeting `localhost:5173`, written to
save screenshots to `C:\exam\screenshots` — run them the same way as
the driver (`node verify.js`) once both dev servers + schema are up,
but treat them as smoke checks, not a pass/fail suite.

## Gotchas

- **`npm install` silently leaves native deps half-installed.** Vite
  and wrangler won't actually start until `npm approve-scripts esbuild
  sharp workerd` runs — the failure mode isn't an install error, it's
  `vite`/`wrangler` misbehaving later with no obvious link back to this.
- **Fresh local D1 has no tables.** Every route touching `DB` 500s with
  `no such table: ...` until `schema.sql` is applied via `wrangler d1
  execute --local`. This isn't a one-time setup step from the repo's
  perspective — a new `.wrangler/state` (e.g. after deleting it, or on
  a fresh clone) needs it again.
- **Admin login always 401s without `worker/.dev.vars`.** There's no
  dev fallback in `worker/src/routes/admin.ts` — `c.env.ADMIN_PASSWORD_HASH`
  is simply `undefined` and `password === undefined` never matches.
- **`worker/.wrangler/` and `worker/.dev.vars` are gitignored** — they
  don't survive a fresh clone; redo the D1 schema load and `.dev.vars`
  step after cloning.
- **Playwright's `chromium` browser binary is a separate download**
  from the `playwright` npm package — `npm install` alone leaves
  `driver.mjs` failing at `chromium.launch()` until `npx playwright
  install chromium` runs.
