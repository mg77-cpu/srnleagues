# Security & Data Standards

## 1. Multi-Tenant Protection

- **Isolation**: Use PostgreSQL RLS (Row Level Security) or strict `where(eq(schema.projectId, currentId))` filters.
- **Server-Side Auth**: Always verify sessions via `cookies()` or `headers()` in Server Actions. Never trust client-provided IDs.

## 2. Attack Prevention

- **SQLi**: Use Drizzle's prepared statements only. No raw string interpolation.
- **Validation**: Every input must be parsed via **Zod**. Reject unvalidated data immediately.
- **CSRF**: Use Next.js 15+ Server Actions to inherit built-in CSRF protection.

## 3. Membership Guardrails

- **Access Control**: Validate membership status on the server before returning sensitive data.
- **Webhooks**: Always verify Stripe signatures before updating user 'pro' status.
- **Error Privacy**: Return generic messages to users; log detailed errors only to the server console.
