# AGENTS.md

Crowdfunding app ("buy me a chai") built with Next.js 16 App Router, React 19, plain JavaScript (no TypeScript), Tailwind v4, Mongoose/MongoDB, next-auth v4.

## Commands

- `npm run dev` — dev server
- `npm run lint` / `npm run build` — the only verification available; **there are no tests**
- Local MongoDB must be running on `localhost:27017` (db `chai_test_db`); connection string comes from `.env.local` (`MONGODB_URI`, gitignored)

## Conventions

- **JavaScript only** — do not create `.ts`/`.tsx` files. Path alias `@/*` maps to the repo root (see `jsconfig.json`).
- React Compiler is enabled (`reactCompiler: true` in `next.config.mjs`) — do not add manual `useMemo`/`useCallback`.
- UI uses shadcn (`components.json`: style `base-nova`, `tsx: false`) plus the Aceternity registry; components live in `components/ui`. Add via `npx shadcn@latest add <name>`.
- **Do not use `lucide-react` icons** — use `react-icons` or inline SVGs instead.
- Remote images are allowlisted per-hostname in `next.config.mjs` (`images.remotePatterns`) — add new hosts there or `next/image` will fail.

## Auth gotchas

- All providers/config live in one file: `app/api/auth/[...nextauth]/route.js`. Export both `authOptions` and legacy alias `authoptions` (other routes import the lowercase one) — keep both when refactoring.
- GitHub provider activates only if `GITHUB_ID`/`GITHUB_SECRET` are set; same pattern for Google (`GOOGLE_CLIENT_*`) and Apple (`APPLE_*`).
- In JWT/session callbacks, `session.user.name` is remapped to the **username** (not display name). Code that looks up users does `User.findOne({ username: session.user.name })`.

## Database

- Use `connectDB()` from `lib/db.js` (cached singleton). Some older API routes call `mongoose.connect()` directly with a hardcoded URI — prefer `connectDB()` in new code and refactor opportunistically.
- Campaign images are stored as binary `Buffer`s inside the `Crowdfund` document (no file storage). Clients POST base64 data URIs; they're served back via `/api/crowdfund/[slug]/images/[index]`.
- Models in `models/` guard against recompilation with `mongoose.models.X || model(...)` — follow this pattern.