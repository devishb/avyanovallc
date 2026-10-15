# 01 — Architecture

## Target architecture

```text
Browser
  ↓
Next.js + React + TypeScript
  ↓ HTTPS / REST
Spring Boot + Java 21
  ↓
PostgreSQL
```

Future integrations may include object storage, email, payments, Redis and asynchronous messaging.

## Responsibility boundary
Next.js owns UI, rendering, navigation and web-specific concerns. Spring Boot owns authentication/authorization enforcement, clients, project requests, proposals, projects, milestones, documents, billing and audit logic.

## Backend strategy
Begin with a modular monolith. Extract services only when operational or scaling requirements justify doing so.
