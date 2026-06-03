# GMC Hub Investments

A USDT staking investment platform where users earn 60–80% APY by staking USDT. Includes user auth, dashboard, admin panel, referral system, and platform settings.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/gmc-hub run dev` — run the frontend (port 22772)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — session signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS v4 + wouter + Framer Motion
- API: Express 5 + express-session + connect-pg-simple
- DB: PostgreSQL + Drizzle ORM
- Auth: Session-based (bcryptjs password hashing, PostgreSQL session store)
- Validation: Zod, drizzle-zod
- Build: esbuild (CJS bundle)

## Where things live

- DB schema: `lib/db/src/schema/` (users, stakes, transactions, referrals, settings)
- API routes: `artifacts/api-server/src/routes/` (auth, stakes, transactions, referrals, admin, settings)
- Frontend pages: `artifacts/gmc-hub/src/pages/` (home, login, register, dashboard, admin)
- Landing sections: `artifacts/gmc-hub/src/components/sections/`
- Auth middleware: `artifacts/api-server/src/middleware/auth.ts`

## Architecture decisions

- Session auth via express-session + connect-pg-simple (sessions stored in Postgres `session` table)
- Session table is auto-created on startup in `app.ts` via `ensureSessionTable()`
- Platform settings (e.g. showCompoundingModule) are stored in `platform_settings` table, defaulted on startup
- All stake/transaction amounts stored as Postgres `numeric` strings, converted to `Number` in API responses
- Admin routes protected by `requireAdmin` middleware checking `req.session.isAdmin`

## Product

- Landing page with hero, investment plans (Regular 60% APY, Fixed 80% APY), calculator, how-it-works, referral program, security features
- User registration with optional referral code → auto-generates unique GMC referral code
- Dashboard showing portfolio balance, active stakes, transaction history, referral earnings
- Admin panel with user management, stake approvals, platform settings toggle

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm --filter @workspace/db run push` after schema changes before restarting the API server
- The `session` table in Postgres is created automatically by the app on startup — do not add it to the Drizzle schema
- `zod` must be in `dependencies` (not `devDependencies`) of `@workspace/api-server` because it's used at runtime
- After adding new routes to the api-server, rebuild with `pnpm --filter @workspace/api-server run build`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
