# Venuvia: Technical Interview & Engineering Defense Guide

This document is crafted to help you clearly explain the architecture, engineering tradeoffs, and technical depth of Venuvia in senior full-stack software engineering interviews.

---

## 1. High-Level Elevator Pitch

> *"Venuvia is a full-stack, Eventbrite-style event marketplace and ticketing platform engineered specifically for the Indian and global event ecosystem. It combines a high-performance React and Three.js 3D frontend with a robust, relational Express and Prisma backend. It covers the full lifecycle of events: multi-city event discovery, atomic concurrency-safe ticket reservations, reserved seating maps, verifiable QR code check-in, real-time organizer sales analytics, and role-based administrative moderation."*

---

## 2. Core Architectural Questions & Model Answers

### Q1: How did you prevent ticket overselling during concurrent checkout spikes (e.g. flash sales)?
**Answer:**
> *"In a high-demand ticketing scenario, multiple buyers simultaneously attempt to purchase the final remaining tickets. If you check capacity and decrement inventory in separate queries without isolation, a classic race condition occurs and tickets get oversold.*
>
> *In Venuvia, we solve this using database transactions (`prisma.$transaction`). Within an atomic transaction block:
> 1. We query the current ticket type with locking.
> 2. We verify that `soldCount + requestedQuantity <= capacity`. If the check fails, the transaction immediately aborts with an `INSUFFICIENT_INVENTORY` error.
> 3. If seats are involved, we verify the physical seat coordinate is currently in `AVAILABLE` status.
> 4. We atomically increment `soldCount` and update the seat status to `RESERVED`.
> 5. We create the `Order`, `OrderItem`, and unique `Ticket` records.
>
> *We wrote an automated test (`Journey 14`) that fires two concurrent Supertest checkout requests against a ticket type with only 1 capacity. One request receives HTTP 201 with tickets, and the other receives HTTP 400 `INSUFFICIENT_INVENTORY`, with the database accurately recording exactly 1 sale."*

---

### Q2: How did you implement gate operations and prevent duplicate ticket check-ins?
**Answer:**
> *"Event day operations require fast, duplicate-safe verification. Each ticket has a globally unique ticket number (`TKT-...`) and a signed QR payload.*
>
> *When an attendee arrives at the venue gate:
> 1. The scanner terminal submits the ticket identifier to `POST /api/tickets/check-in`.
> 2. The endpoint verifies that the scanning user is an authorized organizer staff member or admin for that specific event.
> 3. If the ticket is found in `CHECKED_IN` status, the backend rejects it with `409 Conflict: ALREADY_CHECKED_IN`, returning the exact timestamp of the first check-in and attendee name to alert security personnel.
> 4. If valid, an atomic transaction transitions the ticket to `CHECKED_IN`, stamps `checkedInAt = new Date()`, records the `scannerUserId`, and inserts an immutable `CheckIn` log record.*
>
> *This flow is fully verified in our test suite (`Journey 8`)."*

---

### Q3: Why a TypeScript monorepo with `@venuvia/shared`?
**Answer:**
> *"Full-stack applications often suffer from schema drift—where backend DTOs change but frontend types are forgotten, leading to runtime failures.
>
> In Venuvia, we structured the monorepo with `packages/shared`, which holds domain enums (`UserRole`, `EventStatus`, `TicketStatus`), Zod schemas (`CreateEventSchema`, `CreateOrderSchema`), and API contract interfaces.
>
> Both Express request validation middleware and React forms consume the exact same Zod validation schemas and TypeScript types. If a field name or constraint changes, compilation catches it across both apps at build time."*

---

### Q4: How is 3D performance managed on consumer hardware like a MacBook Air?
**Answer:**
> *"Web 3D can quickly throttle GPU and drain battery if not engineered carefully.
>
> In Venuvia:
> 1. The Three.js 3D hero canvas is isolated to the homepage header. Critical discovery, ticket selection, checkout, and dashboards remain pure lightweight DOM elements.
> 2. The renderer clamps `devicePixelRatio` to `Math.min(window.devicePixelRatio, 1.5)` to avoid rendering 3x Retina pixels on mobile/laptops.
> 3. We implement mouse parallax damping and an optimized geometry budget.
> 4. We provide a full static CSS/SVG fallback when WebGL is unavailable or when the user has `prefers-reduced-motion` enabled in their operating system."*

---

### Q5: How do you handle authentication, roles, and resource authorization?
**Answer:**
> *"We implement defense-in-depth:
> 1. Passwords hashed using `bcrypt` with 10 salt rounds. Plaintext is never stored.
> 2. Tokens are issued via JWT with 7-day expiration and mirrored into HttpOnly cookies.
> 3. We enforce Role-Based Access Control (`UserRole.ATTENDEE`, `ORGANIZER`, `ADMIN`) via `requireRole(...)` middleware.
> 4. We strictly implement resource-level ownership guards: for example, `Journey 15` proves an attendee cannot inspect another user's order by ID, and `Journey 16` proves an organizer cannot modify another organizer's event."*

---

## 3. Resume Bullet Points

- **Full-Stack Event Marketplace & Ticketing Engine (Venuvia):** Engineered an Eventbrite-style platform using React 18, TypeScript, Tailwind CSS, Express, and Prisma ORM across an npm workspaces monorepo.
- **Concurrency-Safe Ticketing & Reserved Seating:** Architected atomic Prisma transactions preventing inventory overselling during simultaneous purchase spikes; implemented visual seat-map selection with section/row constraints.
- **Event-Day Operations & Gate Check-in:** Built an event-day gate scanning terminal rejecting duplicate ticket scans with HTTP 409 and logging tamper-resistant check-in audit timestamps.
- **Interactive 3D Web Experience:** Created an original interactive Three.js 3D hero canvas with pointer parallax, lighting, and graceful WebGL fallbacks, optimized for low GPU utilization.
- **Automated Verification:** Authored 20+ end-to-end integration journeys using Vitest and Supertest validating discovery, booking, authorization boundaries, and admin moderation.
