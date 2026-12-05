# Implementation Tasks — Shree Vinayaka Engineering Services

Work one phase at a time. Do not jump ahead.

## Phase 1: Project Scaffold & Security Baseline
- Initialize monorepo/workspace (`client/` React+Vite+TS+Tailwind, `server/` Node+Express+TS+Mongoose).
- Add `.env.example`, `.gitignore`, ESLint, Prettier, TypeScript configs, and `npm audit` / test scripts.
- **Acceptance Criteria**:
  - Both `client` and `server` build, lint, and type-check cleanly.
  - `GET /api/health` returns `200 OK` without exposing internal details.
- **Security Checks**:
  - Helmet security headers, strict CORS, and generic error handler configured.
  - No secrets in repo; `.env` ignored.

## Phase 2: Database Schema & Public Inquiry API
- Define Mongoose `Inquiry` model (name, email, phone, serviceInterest, message, createdAt).
- Implement `POST /api/inquiries` with Zod validation and rate limiting.
- **Acceptance Criteria**:
  - Valid inquiries persist to MongoDB and return `201 Created`.
  - Invalid payloads return `400 Bad Request` with generic validation feedback.
- **Security Checks**:
  - Abuse-case tests: NoSQL injection payload (`{"$ne": ""}`), oversized payload, and rate-limit exhaustion.

## Phase 3: Responsive Frontend & HD Media Pipeline
- Build responsive pages/sections (Home, About, Services: SMAW/GMAW/FCW/GTAW/SAW, Certifications: ASME/AWS/EN-ISO/API, Contact Form) for mobile, tablet, laptop, and desktop.
- Upscale and optimize images to HD (WebP/AVIF + `srcset`).
- **Acceptance Criteria**:
  - Clean responsive layout across 375px, 768px, 1024px, and 1440px+ viewports.
  - Contact form submits to `POST /api/inquiries` with loading/success/error states.
- **Security Checks**:
  - No `dangerouslySetInnerHTML`; CSP verified with zero inline script violations.

## Phase 4: Final Verification & Hardening
- Run full test suite, linter, type-check, `npm audit`, and pentest review against `docs/SECURITY.md`.
- Verify Vercel + MongoDB Atlas deployment configuration (`vercel.json`, `.env.example`).
- **Acceptance Criteria**:
  - All tests pass, zero high/critical audit findings, docs updated.
