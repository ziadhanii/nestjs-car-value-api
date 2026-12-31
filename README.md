# My Car Value API
**Live:** https://car-value-api.runasp.net/swagger


A NestJS REST API for the My Car Value app. The interesting part is that authentication is built twice: `v1` uses cookie sessions, `v2` uses JWT bearer tokens, and both sit behind the same versioned routes, error format and serialization.

## Live demo

- **http://car-value-api.runasp.net** - Swagger UI at [`/swagger`](http://car-value-api.runasp.net/swagger)
- Try `POST /v1/auth/register` then `POST /v1/auth/login`, or the JWT-based `POST /v2/auth/register`.

Runs on MonsterASP.NET's free plan as a long-lived Node process (`npm install`, `npm run build`, then `node dist/main.js`) with a writable disk, which is what the sqlite database needs. Do not move this one to a serverless host: its filesystem is read-only and the database writes would fail.


## Stack

- NestJS 11 on Express, TypeScript
- TypeORM with SQLite (`better-sqlite3`), `synchronize: true`
- `cookie-session` for v1 auth; `@nestjs/jwt` + `passport-jwt` for v2
- `scrypt` (Node `crypto`) for v1 password hashing, `bcryptjs` for v2
- `class-validator` / `class-transformer`, `nestjs-i18n` (six locales), `@nestjs/swagger`

## Structure

```text
src/
  auth/          auth.controller.ts + auth.service.ts      (v1, cookie session)
                 auth-v2.controller.ts + auth-v2.service.ts (v2, JWT)
                 guards/, strategies/jwt.strategy.ts, decorators/, interceptors/
  users/         /users CRUD, entity, DTOs, errors
  reports/       entity + module + service + controller (no endpoints yet)
  shared/        Result/AppError, toProblem(), ProblemDetailsDto
  Interceptors/  Serialize() response interceptor
  i18n/          translation files per language
  main.ts        cookie-session, URI versioning, i18n pipe/filter, Swagger
```

## Design notes

- URI versioning with `defaultVersion: '1'`. Controllers declare their version, so the same resource is reachable as `/v1/...` and `/v2/...`.
- v1 auth: `cookie-session` middleware, register/login write `session.userId`, logout clears it. `AuthGuard` checks `session.userId`, and `CurrentUserInterceptor` loads that user into `request.currentUser` for `@CurrentUser()`. Passwords are hashed with `scrypt` and a random per-user salt, stored as `salt.hash`.
- v2 auth: a passport-jwt strategy validates the bearer token and loads the user by `sub`. Passwords are hashed with `bcryptjs` (10 rounds), and register/login return `{ accessToken, user }`.
- Both versions share `Result` / `AppError` / `toProblem`, so failures come back in the same problem shape (`title`, `status`, `error.code`, `error.description`) with the description localized from `Accept-Language`.
- `@Serialize(UserDto)` with `excludeExtraneousValues` keeps `password` out of every response.
- TypeORM points at a SQLite file (`db.sqlite`) with `synchronize: true`, so the schema is created from the entities on boot. The `User` entity also has after-insert/update/remove log hooks.

## Status

Auth v1, auth v2 and users CRUD are complete and documented in Swagger.

Missing or rough:

- `reports` has an entity, module and service, but the controller is empty, so no report endpoints exist.
- Hashing differs per version (scrypt in v1, bcryptjs in v2), so an account created through one version cannot log in through the other.
- The `cookie-session` keys are hardcoded in `main.ts` instead of read from env.
- The only test is the default scaffold spec, which expects a `Hello World!` route that does not exist, so `npm run test:e2e` fails.

## Run it

```bash
npm install
npm run start:dev
```

- API: `http://localhost:3000` (or `PORT`)
- Swagger: `http://localhost:3000/swagger`
- Database: `db.sqlite` in the project root, created from the entities on first run
- `JWT_SECRET` is optional and falls back to a hardcoded development value

| Version | Endpoints |
| --- | --- |
| v1 | `POST /v1/auth/register`, `POST /v1/auth/login`, `POST /v1/auth/logout`, `GET /v1/auth/me` |
| v2 | `POST /v2/auth/register`, `POST /v2/auth/login`, `GET /v2/auth/me` |
| both | `GET/POST /v1/users`, `GET/PATCH/DELETE /v1/users/:id` |
