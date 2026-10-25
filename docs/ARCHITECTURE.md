# Venuvia System Architecture

Venuvia is built as a coherent, clean TypeScript monorepo designed for high performance, maintainability, and enterprise-grade event discovery and ticketing.

```
venuvia/
├── apps/
│   ├── api/                   # Express, TypeScript, Prisma REST API
│   │   ├── prisma/            # schema.prisma, schema.postgresql.prisma, seed.ts
│   │   ├── src/
│   │   │   ├── controllers/   # HTTP request mapping & responses
│   │   │   ├── services/      # Business logic & atomic database transactions
│   │   │   ├── middleware/    # Auth (JWT), RBAC, RFC 7807 Error handling, Validation
│   │   │   ├── routes/        # Versioned route declarations
│   │   │   ├── config.ts      # Environment configurations
│   │   │   ├── prisma.ts      # Singleton Prisma Client
│   │   │   ├── app.ts         # Express server instance
│   │   │   └── index.ts       # Server listen & graceful shutdown
│   │   └── src/tests/         # Automated Vitest/Supertest journey suites
│   └── web/                   # React, Vite, Tailwind, Three.js 3D, GSAP
│       ├── src/
│       │   ├── components/    # Reusable UI & interactive 3D hero canvas
│       │   ├── context/       # AuthContext with session & quick demo logins
│       │   ├── pages/         # Marketplace, Details, Account, Organizer, Admin
│       │   ├── lib/           # Axios client & typed API SDK
│       │   └── index.css      # Tailwind directives & brand theme variables
├── packages/
│   └── shared/                # Domain enums, Zod validation schemas, interfaces, DTOs
├── docs/                      # Technical documentation, matrix, and interview guide
├── .env.example               # Complete environment variable template
├── docker-compose.yml         # Containerized PostgreSQL service definition
└── package.json               # Root monorepo workspace configuration
```

---

## 1. Request Lifecycle Architecture

```mermaid
flowchart LR
    Client["React Frontend (apps/web)"] -->|HTTP / JSON| Middleware["Helmet / CORS / RateLimiter"]
    Middleware --> Routing["Express Route Tree (/api)"]
    Routing --> Validation["Zod Request Validator"]
    Validation --> AuthGuard["JWT & RBAC Middleware"]
    AuthGuard --> Controller["Express Controller"]
    Controller --> Service["Domain Service Layer"]
    Service --> Transaction["Prisma $transaction (Atomic)"]
    Transaction --> DB[(PostgreSQL / SQLite)]
```

### Key Architectural Strengths:
1. **Decoupled Data Contracts (`@venuvia/shared`):** Both client and server consume identical TypeScript interfaces, enums, and Zod validation rules, eliminating schema drift.
2. **Defense-in-Depth Security:**
   - Password hashing with salt rounds (`bcryptjs`).
   - Role-Based Access Control (`UserRole.ATTENDEE`, `ORGANIZER`, `ADMIN`) enforced strictly on the server.
   - Resource-Level Authorization preventing unauthorized access to others' orders, tickets, or organizer assets.
   - Idempotency key protection on order creation.
   - Duplicate-checkin rejection at gate scanning.
3. **Optimized 3D Client Experience:**
   - Three.js 3D canvas is isolated with pointer damping and requestAnimationFrame management.
   - Clamped pixel ratio to prevent GPU heating on laptops (MacBook Air friendly).
   - Zero-dependency static CSS/SVG fallback for reduced-motion or environments lacking WebGL.
