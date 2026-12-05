# Security Architecture & Threat Model

Baseline: **OWASP ASVS L2 + OWASP Top 10**

## 1. Security Controls
- **Authentication & Sessions**:
  - Admin passwords hashed with **Argon2id**.
  - **MFA** (TOTP) required for admin accounts.
  - Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`), rotated on login, expired on logout.
  - Rate-limiting + exponential backoff/lockout on `/api/auth/login` and `/api/inquiries`. Generic error messages only.
- **Authorization**:
  - Deny by default on all `/api/admin/*` routes.
  - Server-side role + session verification on every protected request (prevent IDOR / broken access control).
  - Least-privilege MongoDB user (read/write only on application collections).
- **Input / Output**:
  - **Zod** schema validation on every API endpoint.
  - React context-aware escaping; no `dangerouslySetInnerHTML` with user-controlled data.
  - No string-built MongoDB queries; Mongoose parameterized queries + `mongo-sanitize` / strict types to prevent NoSQL injection (`$gt`, `$ne`, etc.).
  - File uploads (if enabled later): allowlist MIME + magic-byte check, size limit, random filenames, stored outside web root, never executed.
  - SSRF protection: no arbitrary server-side URL fetching; allowlist if ever needed.
- **Transport & Headers**:
  - HTTPS only, HSTS, strict CSP (no `unsafe-inline`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors 'none'`.
  - CSRF protection on all state-changing requests.
  - Strict CORS allowlist (no `*` with credentials).
- **Data & Ops**:
  - Minimum PII collected (name, email/phone, message in inquiries).
  - Secrets in environment variables only (`.env.example` committed, `.env` gitignored).
  - Generic errors returned to clients; structured server logs without passwords, tokens, or PII.
  - Lockfile committed, `npm audit` in CI, Dependabot/Renovate, `gitleaks` secret scanning.

## 2. Threat Model

| Asset | Actor | Entry Point | Abuse Case | Mitigation |
|---|---|---|---|---|
| Admin accounts & sessions | External attacker | `/api/auth/login` | Brute-force / credential stuffing / session hijacking | Argon2id, rate-limit + lockout, MFA, `HttpOnly; Secure; SameSite` cookies, session rotation on login |
| Inquiry database (PII) | External attacker | `/api/inquiries`, `/api/admin/inquiries` | NoSQL injection, IDOR, unauthorized read/export | Zod strict schema validation, Mongoose parameterized queries, deny-by-default admin authz |
| Contact / Inquiry form | Bot / spammer | `POST /api/inquiries` | Spam flooding, DoS, stored XSS in admin view | Rate limiting, input length/type limits, React output encoding (no `dangerouslySetInnerHTML`) |
| Static assets & SPA | External attacker | Browser / CDN | Clickjacking, MIME sniffing, XSS via injected scripts | `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, strict CSP (no `unsafe-inline`) |
| Server & DB credentials | Malicious insider / attacker | Git repo, logs, error responses | Secret leakage in code, logs, or stack traces | `.env` gitignored, `gitleaks` pre-commit/CI, generic client errors, sanitized server logs |
| Dependencies / Supply chain | Attacker | `npm` packages | Compromised package / known CVE | Pinned lockfile, `npm audit` in CI, Dependabot/Renovate |
