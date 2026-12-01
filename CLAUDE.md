# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js version

This project pins **Next.js 16.2.9** (App Router) with **React 19**. Per AGENTS.md, this Next.js has breaking changes versus training data. Before writing framework code (routing, `route.js` handlers, server/client component rules, fonts, config), read the relevant guide under `node_modules/next/dist/docs/` (`01-app`, `02-pages`, `03-architecture`). Heed deprecation notices.

## Commands

```bash
npm run dev     # dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

There is no test runner, linter, or typecheck configured — do not assume `npm test`/`npm run lint` exist.

## Architecture

A real-time CTF flag-submission board. Players set a handle (stored in `localStorage`), submit flags, and a live global feed animates whenever anyone captures a flag.

**Data flow for a submission:** `app/page.js` (client) → `POST /api/submit` → validate flag against `challenges.json` → dedupe + persist in Upstash Redis → broadcast via Pusher → every connected `app/page.js` receives the `flag-submitted` event on the `ctf-feed` channel and updates its feed. Initial feed state comes from `GET /api/feed` on mount.

Key pieces:
- `app/page.js` — the entire single-page UI (client component). Subscribes to Pusher channel `ctf-feed`, event `flag-submitted`.
- `app/api/submit/route.js` — the core endpoint. Matches `flag` against `challenges.json`, blocks re-submits via Redis set `ctf:solved:<username>`, pushes onto list `ctf:submissions` (trimmed to 50), then triggers the Pusher event.
- `app/api/feed/route.js` — returns the latest 50 submissions from `ctf:submissions`.
- `app/api/admin/clear/route.js` — `GET /api/admin/clear?secret=<ADMIN_SECRET>` flushes the whole Redis DB. Gated only by the `ADMIN_SECRET` env var.
- `lib/pusher.js` / `lib/pusherClient.js` — server (`pusherServer`) and browser (`getPusherClient`, a `window`-scoped singleton) Pusher instances.
- `challenges.json` (gitignored; template: `challenges.example.json`) — source of truth for valid flags and challenge names. Edit here to change what flags are accepted; the answer flags live in this file.

**External services degrade gracefully:** every route checks for its env vars first. Missing Upstash → feed/persistence is skipped (submit still validates + broadcasts). Missing Pusher → no live broadcast. This lets the app run locally without credentials, but the live feed won't work.

**Import alias:** `@/*` maps to the repo root (see `jsconfig.json`), e.g. `@/lib/pusher`, `@/challenges.json`.

## Environment

Copy `.env.local.example` to `.env.local`. Required for full functionality:
- `PUSHER_APP_ID`, `NEXT_PUBLIC_PUSHER_KEY`, `PUSHER_SECRET`, `NEXT_PUBLIC_PUSHER_CLUSTER`
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
- `ADMIN_SECRET` — protects the DB-clear endpoint

`NEXT_PUBLIC_*` vars are exposed to the browser; the rest are server-only.

## Note on this being a CTF

This app is itself CTF infrastructure. `public/challenges/` holds challenge artifacts served to players. `challenges.json` contains the real answer flags and is **gitignored** (this repo is public): copy `challenges.example.json` to `challenges.json` and fill in the flags locally. On Vercel the flags come from the `CHALLENGES_JSON` env var (the whole JSON array as one string); `scripts/write-challenges.mjs` runs as `prebuild`/`predev` and writes `challenges.json` from it. When adding or changing a flag, update `CHALLENGES_JSON` in Vercel too. Never hardcode flags in source — server code reads them from `challenges.json`.
