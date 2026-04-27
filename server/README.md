# PICO Backend

Express + Firebase Admin (Firestore) REST API for the PICO storefront.

## One-time setup

1. **Service account key** — Firebase Console → Project settings → Service accounts → *Generate new private key*. Save the JSON as `server/serviceAccountKey.json` (gitignored).
2. **Enable Firestore** — Console → Build → Firestore Database → *Create database* (production mode, region `us-central` or your choice).
3. **Enable Auth** — Console → Build → Authentication → *Get started* → enable **Email/Password** provider.
4. `cp server/.env.example server/.env` and adjust `CORS_ORIGIN` if needed.
5. `cd server && npm install`

## Run

```bash
npm run dev      # starts on http://localhost:4000
npm run seed     # populates products collection
```

## Endpoints

All authenticated routes need `Authorization: Bearer <Firebase ID token>`.

| Method | Path                       | Auth | Notes                       |
|--------|----------------------------|------|-----------------------------|
| GET    | /health                    | —    | health check                |
| GET    | /api/products              | —    | `?category=Fruits&limit=50` |
| GET    | /api/products/search?q=... | —    |                             |
| GET    | /api/products/:id          | —    |                             |
| POST   | /api/auth/register-profile | yes  | call after Firebase signup  |
| GET    | /api/auth/me               | yes  |                             |
| GET    | /api/profile               | yes  |                             |
| PUT    | /api/profile               | yes  |                             |
| GET    | /api/cart                  | yes  |                             |
| POST   | /api/cart                  | yes  | `{productId, quantity, …}`  |
| PUT    | /api/cart/:productId       | yes  | `{quantity}`                |
| DELETE | /api/cart/:productId       | yes  |                             |
| DELETE | /api/cart                  | yes  | clear cart                  |
| GET    | /api/wishlist              | yes  |                             |
| POST   | /api/wishlist              | yes  |                             |
| DELETE | /api/wishlist/:productId   | yes  |                             |
| GET    | /api/orders                | yes  |                             |
| GET    | /api/orders/:id            | yes  |                             |
| POST   | /api/orders                | yes  | create order                |
| POST   | /api/orders/:id/cancel     | yes  |                             |
