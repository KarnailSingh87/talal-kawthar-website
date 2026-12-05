# Architecture — Shree Vinayaka Engineering Services (MERN)

## 1. Overview
Full-stack responsive web application for **Shree Vinayaka Engineering Services** (mechanical engineering solutions, manufacturing support, and welding training/certifications: SMAW, GMAW, FCW, GTAW, SAW; ASME, AWS, EN-ISO, API), built on the **MERN stack** (MongoDB, Express.js, React, Node.js).

## 2. Proposed Stack (Boring, Well-Maintained)
- **Frontend**: React 18 + Vite + TypeScript + Tailwind CSS (responsive mobile-first design for mobile, tablet, laptop, desktop; `srcset` / WebP/AVIF high-resolution HD-upscaled assets).
- **Backend**: Node.js (LTS) + Express.js + TypeScript.
- **Database**: MongoDB + Mongoose ODM (strict schemas, parameterized queries, no raw string-built queries).
- **Validation**: Zod (shared/server-side schema validation on every endpoint).
- **Security & Auth**:
  - `helmet` (HSTS, CSP without `unsafe-inline`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`).
  - `express-rate-limit` (rate limiting on auth, contact/inquiry, and API routes).
  - `argon2` (Argon2id password hashing for admin accounts).
  - `cookie-parser` + `csurf` / double-submit CSRF or SameSite=Lax/Strict `HttpOnly; Secure` session cookies.
  - `cors` (strict origin allowlist, no wildcard with credentials).
- **Testing & Quality**: Vitest / Jest + Supertest (API & abuse-case tests), ESLint, Prettier, TypeScript (`tsc --noEmit`).

## 3. High-Level System Architecture
```
[Browser: Mobile / Tablet / Laptop / Desktop]
        │  HTTPS (TLS 1.2+)
        ▼
[Reverse Proxy / CDN / Static Host]
   ├── Static React SPA + HD/Upscaled Images (WebP/AVIF, srcset)
   └── /api/*  ──► [Express.js API Server]
                      ├── Security Middleware (Helmet, CORS, Rate Limit, CSRF)
                      ├── Zod Input Validation
                      ├── Auth & RBAC Middleware (Admin Session + MFA)
                      └── Controllers / Services
                             └──► [MongoDB (Least-Privilege DB User)]
```

- **Hosting**: Vercel (React SPA + Express/Serverless API) + MongoDB Atlas.
- **Core Modules**:
  1. **Public Website (React SPA)**: Home/Hero, About Us, Services (SMAW, GMAW, FCW, GTAW, SAW; Manufacturing Support; QC & Inspection), Certifications (ASME, AWS, EN-ISO, API), Contact & Inquiry Form.
  2. **Backend API (Express + MongoDB Atlas)**:
     - `GET /api/health` — liveness/readiness check (no secrets/internal info)
     - `POST /api/inquiries` — public contact/training inquiry submission (Zod-validated, rate-limited)
  3. **Media Pipeline**:
     - Images extracted from the company `.pptx`, HD-upscaled (2x/4x), converted to WebP/AVIF with fallback, served with responsive `srcset` and lazy loading.
