# AGENTS.md

## Cursor Cloud specific instructions

### Overview

ReelFuse is an AI-powered video ad creation platform built with **Next.js 14** (App Router), **React 18**, **Tailwind CSS**, and **shadcn/ui**. It uses **Supabase** for auth/database/storage, **OpenAI** for embeddings, **Mux** for video hosting, and several other external APIs (ElevenLabs, Creatomate, AirOps, Google Vertex AI).

### Running the app

- **Dev server:** `pnpm dev` (port 3000)
- **Lint:** `pnpm lint`
- **Build:** `pnpm build`
- See `package.json` scripts for all commands.

### Environment variables

A `.env.local` file is required with these keys (see `utils/supabase/`, `lib/mux.ts`, `lib/openai.ts`, `src/inngest/functions.ts`):

| Variable | Used by |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase client (auth, DB, storage) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase client |
| `OPENAI_API_KEY` | Server-side OpenAI (embeddings, GPT) |
| `NEXT_PUBLIC_OPENAI_API_KEY` | Client-side OpenAI |
| `MUX_TOKEN_ID` | Mux video hosting |
| `MUX_TOKEN_SECRET` | Mux video hosting |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for internal API calls (use `http://localhost:3000` in dev) |

The app builds and the dev server starts with placeholder values for these keys; only API calls to the respective services will fail.

### Gotchas

- Both `package-lock.json` and `pnpm-lock.yaml` exist. Use **pnpm** as the package manager (matches the lockfile that is kept up to date).
- `pnpm.onlyBuiltDependencies` in `package.json` allows `esbuild` and `sharp` native builds to run automatically. Without this, `pnpm install` requires interactive approval.
- The Supabase URL is hardcoded as `uwfllbptpdqoovbeizya.supabase.co` in several places (not only via env vars). The hosted Supabase instance is the primary backend; local Supabase (`supabase/config.toml`) is optional.
- The middleware (`middleware.ts`) runs Supabase session refresh on every request. If `NEXT_PUBLIC_SUPABASE_ANON_KEY` is a placeholder, the middleware still passes through but auth-dependent routes will redirect to `/sign-in`.
- No automated test suite exists (no test framework configured). Lint (`pnpm lint`) is the only automated check.
- Several API keys (ElevenLabs, Creatomate, AirOps) are hardcoded in client-side code rather than using env vars.
