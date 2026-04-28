# PICO Backend

Node + Express API for the PICO storefront and admin console. All persistence is in Firebase (Firestore + Firebase Auth) — no local seed data, no committed JSON fixtures.

## Architecture

Layered, feature-modular. Every module (`auth`, `users`, `products`, `categories`, `cart`, `wishlist`, `orders`, `site-content`, `admin`) ships the same five files so reviewers can read one and trust the rest:

```
src/modules/<feature>/
├── <feature>.routes.js       # URL → middleware mapping (no business logic)
├── <feature>.controller.js   # request/response transform; calls service
├── <feature>.service.js      # business rules; throws AppError; calls repos
├── <feature>.repository.js   # only layer that touches Firestore
├── <feature>.schema.js       # zod schemas for body/query/params
└── index.js                  # exports the router
```

Cross-cutting:

```
src/
├── config/        # env validation (zod), Firebase Admin init
├── core/          # AppError hierarchy, asyncHandler, validate(), pino logger, http helpers
├── middleware/    # auth (verifyToken, requireAdmin), error handler, rate limit, request id
├── shared/        # BaseRepository, pagination helper
├── modules/<feature>/
├── app.js         # express assembly: middleware → modules → error
└── server.js      # listener + signal handling
```

### Layering rules

- **routes** — knows URLs and middleware. Never touches the database.
- **controller** — parses request, calls service, formats response. No business logic, no Firestore.
- **service** — business rules. Composes repositories. Throws `AppError` subclasses; never sends responses.
- **repository** — the only layer that touches Firestore. Returns plain JSON-safe objects.
- **schema** — zod, single source of truth for request shapes. The `validate(schema)` middleware enforces and coerces inputs.

### Errors and validation

- All async route handlers are wrapped in `asyncHandler` so rejections reach the central error pipeline.
- Domain errors are typed: `ValidationError`, `UnauthorizedError`, `ForbiddenError`, `NotFoundError`, `ConflictError`, `TooManyRequestsError`.
- The error middleware maps `AppError` subclasses to their declared status/code and never leaks Firestore internals.
- Zod parses `body`, `query`, `params` at the boundary — controllers and services trust their inputs.

## Setup

```bash
npm install
cp .env.example .env
# Place a Firebase service account key at ./serviceAccountKey.json
# (Firebase Console → Project settings → Service accounts → Generate new private key)
npm run dev
```

Health check: `GET http://localhost:4000/health`.

## Bootstrapping data

There are **no seed scripts** in this repo. All data lives in Firestore. To populate:

1. **Bootstrap the first admin** (one-time):
   ```bash
   npm run set-admin -- you@example.com
   ```
   The user must already exist in Firebase Auth (sign them up via the frontend first). After running, sign out and back in so the new ID token carries the `admin` claim.

2. **Add categories, products, site content, etc.** via the admin dashboard once it is in place (or the Firebase console for an initial bootstrap).

To revoke admin: `npm run set-admin -- you@example.com --revoke`.

## Environment variables

Validated at boot via `src/config/env.js`. Boot fails fast if anything required is missing or malformed.

| Variable | Default | Notes |
|---|---|---|
| `NODE_ENV` | `development` | `development` / `test` / `production` |
| `PORT` | `4000` | |
| `CORS_ORIGIN` | `*` | Comma-separated allowlist or `*` |
| `GOOGLE_APPLICATION_CREDENTIALS` | — | Path to service-account JSON |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | — | Inline JSON; overrides the path |
| `LOG_LEVEL` | `info` | pino level |
| `RATE_LIMIT_WINDOW_MS` | `900000` | 15 min |
| `RATE_LIMIT_MAX` | `300` | per window per IP |

## API surface

All routes mounted under `/api`.

### Public

- `GET /products`, `/products/:id`, `/products/search`, `/products/filters/meta`
- `GET /categories`, `/categories/:id`
- `GET /site-content`, `/site-content/:slug`
- `GET /health`

### Authenticated (Bearer token)

- `POST /auth/register-profile`, `GET /auth/me`
- `GET /users/profile`, `PUT /users/profile`
- `GET /cart`, `POST /cart`, `PUT /cart/:productId`, `DELETE /cart/:productId`, `DELETE /cart`
- `GET /wishlist`, `POST /wishlist`, `DELETE /wishlist/:productId`, `DELETE /wishlist`
- `GET /orders`, `GET /orders/:id`, `POST /orders`, `POST /orders/:id/cancel`

### Admin only (token + `admin` custom claim)

- `POST/PUT/DELETE /products`, `/categories`
- `PUT /site-content/:slug`
- `GET /admin/overview`, `/admin/analytics`
- `GET /admin/users`, `PATCH /admin/users/:uid`
- `GET /admin/orders`, `PATCH /admin/orders/:id`

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Watch mode (node --watch) |
| `npm start` | Production start |
| `npm run lint` / `lint:fix` | ESLint |
| `npm run format` / `format:check` | Prettier |
| `npm run set-admin <email>` | Grant admin (`--revoke` to revoke) |
