# Copilot Instructions for Health Management

## 1) Big picture
- Node.js backend only (in `/backend`). No tests currently configured.
- Entrypoint: `backend/server.js` (does `dotenv`, connects MongoDB via `src/db/db.js`, configures routes).
- API routes:
  - `/auth/*`: `src/routes/auth.routes.js` (`register`, `login`, `logout`)
  - `/api/health`: `src/routes/health.routes.js` (auth + role-based `care_manager`)
  - `/api/patient/:id`: `src/routes/health.routes.js` (auth)
  - `/api/alerts`: `src/routes/alert.routes.js` (auth)
- Controllers handle payload -> model operations:
  - `src/controller/auth.controller.js`: bcrypt/jwt flows
  - `src/controller/health.controller.js`: creates `Health`, then runs `src/utils/checkAlerts.utils.js` and creates `Alert`
  - `src/controller/alert.controller.js`: reads all alerts.

## 2) Project conventions
- ES module syntax (`import`/`export`) and `package.json` has `type: "module"`.
- Mongoose models in `src/models` and use schema timestamps where needed.
- Auth token in HTTP `Authorization` header as `Bearer <token>`; middleware in `src/middleware/auth.middleware.js` stores decoded jwt in `req.user`.
- Role guard in `src/middleware/role.middleware.js` checks `req.user.role`.
- No explicit error handling middleware yet; follow existing pattern where controllers return `res.status(...)` directly.

## 3) Key environment variables
- `PORT` (e.g. 5000)
- `MONGODB_URI` (MongoDB connection string)
- `JWT_SECRET` (sign/verify JWT tokens)

## 4) Workflow commands
- Setup: `cd backend && npm install`
- Start server: `cd backend && npx nodemon server.js` (or `node server.js`)
- Debug: attach inspector to opened node process if needed; logs from `console.log` in `server.js` and Mongo connect.
- Tests: none exist; for new features add to `scripts.test` and create test folder.

## 5) Invariant and integration details
- `addHealthData` creates an Alert record for each threshold breach from `checkAlerts`.
- `PatientId` in health and alert is a Mongoose ObjectId to `User`/patient, but no explicit FK enforcement.
- `bloodPressure` object includes `systolic`/`diastolic`; `checkAlerts` assumes present.

## 6) When changing code
- Keep route structure and middleware usage consistent (`src/routes/*`).
- Use `await` for Mongoose create/find operations in controllers.
- Keep payload keys in controllers aligned with schema names (e.g. `heartRate`, `oxygenLevel`, `bloodPressure`).

## 7) Missing features to be aware of
- No rate limiting, no password reset, no request validation library (e.g. JOI), no centralized error middleware.
- No frontend folder details provided in this doc; backend-only instructions unless asked.

---

If any section is unclear or missing something (for example, expected frontend integration patterns or plan for tests), I can iterate immediately.