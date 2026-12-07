# My Car Value API

A NestJS REST API for the **My Car Value** application, providing user management, dual-version authentication (cookie-session in `v1` and JWT Bearer tokens in `v2`), localized validation/error responses, and interactive Swagger documentation.

## Features

- **URI API Versioning** (`defaultVersion: '1'`):
  - **V1 (`/v1/auth/*`)**: Cookie-session based authentication (`register`, `login`, `logout`, `me`) using `cookie-session`.
  - **V2 (`/v2/auth/*`)**: Stateless JWT Bearer token authentication (`register`, `login`, `me`) with `bcryptjs` password hashing.
- **User Management (`/v1/users`)**: CRUD endpoints (`GET`, `POST`, `PATCH`, `DELETE`) with response serialization via a custom `Serialize` interceptor.
- **Internationalization (`nestjs-i18n`)**: `Accept-Language` header resolution supporting `en`, `ar`, `de`, `es`, `fr`, and `it` for errors and validation messages.
- **Result & Problem Details Pattern**: Structured error handling (`Result`, `AppError`, `toProblem`, `ProblemDetailsDto`).
- **OpenAPI / Swagger UI**: Interactive API documentation available at `/swagger`.

## Technologies Used

- **Framework & Language**: NestJS (`@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express`), TypeScript
- **Database & ORM**: TypeORM (`@nestjs/typeorm`, `typeorm`), SQLite (`better-sqlite3`)
- **Authentication & Security**: `cookie-session`, `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`, `bcryptjs`
- **Validation & Transformation**: `class-validator`, `class-transformer`
- **Internationalization**: `nestjs-i18n`
- **API Documentation**: `@nestjs/swagger`, `swagger-ui-express`
- **Testing & Tooling**: Jest, Supertest, ESLint, Prettier

## Project Structure

```text
├── src/
│   ├── auth/                # V1 (cookie-session) & V2 (JWT) auth controllers, services, guards, strategies
│   ├── i18n/                # Localization JSON files (ar, de, en, es, fr, it)
│   ├── Interceptors/        # Custom serialization interceptor
│   ├── reports/             # Reports module, entity, controller, and service
│   ├── shared/              # Result helpers, AppError, and ProblemDetailsDto
│   ├── users/               # Users module, entity, DTOs, errors, controller, and service
│   ├── app.module.ts        # Root module configuring TypeORM (SQLite) and I18nModule
│   └── main.ts              # Bootstrap with versioning, global i18n pipes/filters, and Swagger setup
├── test/                    # End-to-end test setup (Jest + Supertest)
└── package.json
```

## Getting Started

### Prerequisites

- Node.js and npm

### Installation

```bash
npm install
```

### Running the Application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Production
npm run build
npm run start:prod
```

By default, the server listens on `http://localhost:3000` (configurable via `PORT`), and Swagger UI is served at `http://localhost:3000/swagger`.

### Running Tests

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```
