# Venuvia — Microservices Architecture Specification

**Institution & Academic Level:** Advanced Full-Stack Software Engineering & Distributed Systems  
**Project:** Venuvia (Live Event Discovery, Management & Ticketing Platform)  
**Date:** November 2026  
**Pattern:** Polyglot Distributed Microservices with Database-Per-Service & Event-Driven Pub/Sub

---

## 1. Executive Summary & Architectural Motivation

Venuvia was originally engineered as a modular monolith. To meet enterprise requirements for high-concurrency ticket sales (e.g. flash sales with high ticket contention), independent deployment velocity, fault domain isolation, and horizontal auto-scaling, the system has been refactored into a **Genuine Microservices Architecture** orchestrated using **Docker** and **Docker Compose**.

### Key Architectural Tenets:
1. **Single Responsibility Principle (SRP):** Each microservice encapsulates a cohesive bounded domain (Auth, User, Event, Booking, Organizer, Notification).
2. **Database-Per-Service Pattern:** No two services share database tables, schemas, or direct SQL connections. Each service owns its dedicated PostgreSQL database (`venuvia_auth`, `venuvia_user`, `venuvia_event`, `venuvia_booking`, `venuvia_organizer`, `venuvia_notification`).
3. **API Gateway Pattern:** A centralized edge gateway handles reverse proxy routing, JWT token extraction, unified error shaping, rate limiting, and CORS compliance.
4. **Dual Synchronous & Asynchronous Communication:**
   - **Synchronous (REST / HTTP):** Low-latency queries and immediate verification (e.g., verifying ticket availability before checkout).
   - **Asynchronous (Redis Pub/Sub Event Bus):** Decoupled, non-blocking side-effects (e.g., dispatching order confirmation emails, tracking audit logs, updating organizer analytics).
5. **Standardized Shared Contracts:** Domain enums, event payload interfaces, and constants are compiled into `@venuvia/shared` (supporting both ESM for Vite frontend and CJS for Node.js microservices).

---

## 2. High-Level System Architecture Diagram

```mermaid
flowchart TB
    Client["🌐 Client (React 19 / Vite SPA) - Port 5173"]
    Gateway["🛡️ API Gateway (Express Reverse Proxy) - Port 5001"]

    subgraph CoreServices ["Backend Domain Microservices"]
        AuthSvc["🔐 Auth Service\n(:5002)"]
        UserSvc["👤 User Service\n(:5003)"]
        EventSvc["🎪 Event Service\n(:5004)"]
        BookingSvc["🎟️ Booking Service\n(:5005)"]
        OrgSvc["📊 Organizer Service\n(:5006)"]
        NotifSvc["🔔 Notification Service\n(:5007)"]
    end

    subgraph DataTier ["Isolated PostgreSQL Databases (Database-Per-Service)"]
        DB_Auth[("venuvia_auth")]
        DB_User[("venuvia_user")]
        DB_Event[("venuvia_event")]
        DB_Booking[("venuvia_booking")]
        DB_Org[("venuvia_organizer")]
        DB_Notif[("venuvia_notification")]
    end

    RedisBroker["⚡ Redis Pub/Sub Event Bus\n(Port 6379)"]

    %% Client communication
    Client -->|"HTTP Requests (/api/*)"| Gateway

    %% Gateway routes
    Gateway -->|"/api/auth/*"| AuthSvc
    Gateway -->|"/api/users/*"| UserSvc
    Gateway -->|"/api/events/*"| EventSvc
    Gateway -->|"/api/bookings/*, /api/orders/*"| BookingSvc
    Gateway -->|"/api/organizer/*"| OrgSvc
    Gateway -->|"/api/notifications/*"| NotifSvc

    %% Database connections
    AuthSvc --- DB_Auth
    UserSvc --- DB_User
    EventSvc --- DB_Event
    BookingSvc --- DB_Booking
    OrgSvc --- DB_Org
    NotifSvc --- DB_Notif

    %% Synchronous Inter-Service calls
    BookingSvc -.->|"GET /api/events/:id\n(Ticket Availability Check)"| EventSvc
    OrgSvc -.->|"GET /api/events?organizerId=:id"| EventSvc
    OrgSvc -.->|"GET /api/bookings/orders"| BookingSvc
    AuthSvc -.->|"POST /api/users (Profile Init)"| UserSvc

    %% Asynchronous Event Bus (Pub/Sub)
    AuthSvc ==>|"PUB: user.registered"| RedisBroker
    BookingSvc ==>|"PUB: order.completed\norder.cancelled"| RedisBroker
    BookingSvc ==>|"PUB: ticket.checked_in"| RedisBroker

    RedisBroker ==>|"SUB: user.registered"| NotifSvc
    RedisBroker ==>|"SUB: order.completed"| NotifSvc
    RedisBroker ==>|"SUB: order.completed"| OrgSvc
```

---

## 3. Microservice Specifications & Bounded Contexts

| Service | Port | Database | Primary Responsibility | Sync Dependencies | Events Published / Consumed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **API Gateway** | `5001` | None | Unified API edge, request routing, auth proxying, health checks | All services | None (Stateless Proxy) |
| **Auth Service** | `5002` | `venuvia_auth` | User registration, password hashing (`bcryptjs`), JWT generation, sessions, audit logs | User Service | **PUB:** `user.registered`<br>**PUB:** `user.logged_in` |
| **User Service** | `5003` | `venuvia_user` | User profiles, preferences, saved bookmark events | None | None |
| **Event Service** | `5004` | `venuvia_event` | Events CRUD, categories, venue details, ticket tier pricing & capacity | None | **PUB:** `event.created`<br>**PUB:** `event.published` |
| **Booking Service** | `5005` | `venuvia_booking` | Orders, ticket generation, QR code rendering, promo codes, check-in validation | Event Service | **PUB:** `order.completed`<br>**PUB:** `ticket.checked_in` |
| **Organizer Service** | `5006` | `venuvia_organizer`| Organizer profiles, payout tracking, staff team management, aggregated metrics | Event Service, Booking Service | **SUB:** `order.completed` (updates metrics) |
| **Notification Service**| `5007` | `venuvia_notification` | System notifications, simulated email dispatch logging, user alerts | None | **SUB:** `user.registered`<br>**SUB:** `order.completed` |

---

## 4. Database-Per-Service Architecture

Each domain service holds **exclusive authority** over its relational schema. No cross-database joins or foreign keys exist between different databases.

### Cross-Service Entity References
Where cross-service relationships exist, services store **immutable foreign identifiers** (UUIDs / CUIDs):
- `Booking.Order` stores `userId` (pointing to `Auth.UserCredential.id`) and `eventId` (pointing to `Event.Event.id`).
- When the Booking Service renders an order summary, it fetches ticket capacity and venue details from the Event Service via REST API (`GET http://event-service:5004/api/events/:id`).
- Data consistency across services is guaranteed via **Eventual Consistency** orchestrated over the Redis message broker.

```mermaid
erDiagram
    %% Auth Database
    UserCredential ||--o{ Session : "has"
    UserCredential ||--o{ AuthAuditLog : "generates"

    %% User Database
    UserProfile ||--o{ SavedEvent : "bookmarks"

    %% Event Database
    Event ||--o{ TicketType : "defines"
    Category ||--o{ Event : "classifies"
    Venue ||--o{ Event : "hosts"

    %% Booking Database
    Order ||--o{ OrderItem : "contains"
    Order ||--o{ Ticket : "issues"
    PromoCode ||--o{ Order : "discounts"

    %% Organizer Database
    OrganizerProfile ||--o{ OrganizerMember : "employs"
    OrganizerProfile ||--o{ PayoutRecord : "receives"

    %% Notification Database
    NotificationRecord }o--|| UserProfile : "targets"
    EmailLog }o--|| Order : "confirms"
```

---

## 5. Event-Driven Asynchronous Communication (Redis Pub/Sub)

For operations where immediate response to the client is required without waiting for secondary workflows, services emit strongly-typed events to Redis channels.

### Message Contract Definition (`packages/shared/src/events.ts`):
```typescript
export interface OrderCompletedEvent {
  orderId: string;
  orderNumber: string;
  userId?: string;
  eventId: string;
  attendeeName: string;
  attendeeEmail: string;
  totalAmount: number;
  ticketCount: number;
  timestamp: string;
}

export interface UserRegisteredEvent {
  userId: string;
  email: string;
  name: string;
  role: string;
  timestamp: string;
}

export interface TicketCheckedInEvent {
  ticketId: string;
  ticketNumber: string;
  eventId: string;
  attendeeName: string;
  checkedInAt: string;
}
```

### Event Flow Sequence: Ticket Purchase
```mermaid
sequenceDiagram
    autonumber
    actor Attendee
    participant Gateway as API Gateway (:5001)
    participant Booking as Booking Service (:5005)
    participant Event as Event Service (:5004)
    participant DB as venuvia_booking DB
    participant Redis as Redis Pub/Sub (:6379)
    participant Notif as Notification Service (:5007)
    participant Org as Organizer Service (:5006)

    Attendee->>Gateway: POST /api/bookings/checkout
    Gateway->>Booking: Forward checkout request
    Booking->>Event: GET /api/events/:id (Validate capacity & tier price)
    Event-->>Booking: Return 200 OK (Capacity valid)
    Booking->>DB: Write Order & generate QR Tickets (Atomic Transaction)
    Booking->>Redis: PUBLISH 'order.completed'
    Booking-->>Gateway: Return 201 Created (Order summary + QR tickets)
    Gateway-->>Attendee: Render Booking Confirmation UI

    par Asynchronous Handlers
        Redis-->>Notif: DISPATCH 'order.completed'
        Notif->>Notif: Create NotificationRecord & Log Email Dispatch
        Redis-->>Org: DISPATCH 'order.completed'
        Org->>Org: Increment Organizer Gross Revenue & Attendee Counter
    end
```

---

## 6. Docker & Docker Compose Container Topology

The complete platform runs in isolated Docker containers communicating across an internal bridge network (`venuvia-net`):

```yaml
services:
  postgres:             # Shared engine, 6 isolated logical databases (port 5432)
  redis:                # High-speed in-memory message broker (port 6379)
  auth-service:         # Node.js 20 Alpine, Prisma Musl Engine (port 5002)
  user-service:         # Node.js 20 Alpine, Prisma Musl Engine (port 5003)
  event-service:        # Node.js 20 Alpine, Prisma Musl Engine (port 5004)
  booking-service:      # Node.js 20 Alpine, Prisma Musl Engine (port 5005)
  organizer-service:    # Node.js 20 Alpine, Prisma Musl Engine (port 5006)
  notification-service: # Node.js 20 Alpine, Prisma Musl Engine (port 5007)
  api-gateway:          # Edge reverse proxy (port 5001)
  web:                  # React 19 SPA served via Nginx (port 5173)
```

---

## 7. Fault Domain Isolation & Resilience

1. **Independent Failures:** If `notification-service` is temporarily stopped, ticket bookings through `booking-service` and discovery through `event-service` continue operating without interruption. Redis safely decouples the producer from downstream consumers.
2. **Database Isolation:** Heavy analytical queries on `venuvia_organizer` cannot lock tables or exhaust connection pools in `venuvia_booking`.
3. **Independent Scalability:** In high-traffic scenarios (e.g. concert ticketing opens), `booking-service` and `event-service` can be scaled horizontally without scaling low-traffic services like `organizer-service`.
