# Frontend setup workaround (contributor note)

This file is **not** part of the original interviewer repo instructions. It documents a local workaround used for this take-home submission **without modifying** upstream `setup.js` or `QUICK_SETUP.md`.

## Problem

Running `node setup.js` as described in `QUICK_SETUP.md` can fail with:

```text
ReferenceError: require is not defined in ES module scope
```

**Why:** `frontend/package.json` sets `"type": "module"`, so Node treats `.js` files as ES modules (ESM). The provided `setup.js` uses CommonJS (`require`, `require.main`). Those APIs are not available in ESM `.js` files.

This is an upstream template mismatch (Vite projects commonly use `"type": "module"`). It is unrelated to Windows vs Linux/WSL—the same error appears on any OS.

## Solution (added for this submission)

Use the added **`setup.cjs`** file, which is the same interactive env-copy behavior in CommonJS (`.cjs` is always treated as CommonJS even when `"type": "module"`).

From the `frontend/` directory:

```bash
node setup.cjs
```

Then continue with `npm install` and `npm run dev` as in `QUICK_SETUP.md`.

**Alternative (no script):**

```bash
cp env.development .env
```

On Windows PowerShell:

```powershell
Copy-Item env.development .env
```

## API base URL tip

After copying env files, confirm `.env` matches how `src/services/api.ts` builds URLs (paths like `/api/books`). If requests hit `/api/api/books`, set `VITE_API_BASE_URL` to the server origin only (e.g. `http://127.0.0.1:5001`) without a trailing `/api`.

## What we did *not* change

- `setup.js` — left as upstream (still fails under ESM until upstream fixes it)
- `QUICK_SETUP.md` — left as upstream
- `package.json` — no new npm scripts added

Only **new** artifacts: `setup.cjs` and this note.