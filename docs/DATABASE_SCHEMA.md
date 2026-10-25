# Venuvia Database Schema & Entity Relationships

The Venuvia persistence layer is designed with a fully normalized relational architecture using **Prisma ORM**.
It operates out-of-the-box on local zero-dependency SQLite for instant development, and includes dual PostgreSQL configuration (`schema.postgresql.prisma`) for production deployments.

---

## 1. Entity-Relationship Overview

```mermaid
erDiagram
    User ||--o{ Session : "has"
    User ||--o{ OrganizerMember : "belongs to"
    User ||--o{ OrganizerProfile : "owns"
    User ||--o{ Order : "places"
    User ||--o{ SavedEvent : "saves"
    User ||--o{ OrganizerFollow : "follows"
    User ||--o{ AuditLog : "triggers"

    OrganizerProfile ||--o{ OrganizerMember : "staffed by"
    OrganizerProfile ||--o{ Event : "hosts"
    OrganizerProfile ||--o{ PromoCode : "creates"
    OrganizerProfile ||--o{ OrganizerFollow : "has followers"

    Category ||--o{ Event : "classifies"
    Venue ||--o{ Event : "locates"
    Venue ||--o{ SeatingSection : "contains"
    SeatingSection ||--o{ Seat : "has"

    Event ||--o{ TicketType : "offers"
    Event ||--o{ Order : "receives"
    Event ||--o{ Ticket : "admits"
    Event ||--o{ SavedEvent : "saved by"
    Event ||--o{ PromoCode : "applies"

    TicketType ||--o{ OrderItem : "included in"
    TicketType ||--o{ Ticket : "instances"

    Order ||--o{ OrderItem : "contains"
    Order ||--o{ Ticket : "generates"
    Order ||--|| Payment : "settled via"
    Order }o--|| PromoCode : "discounted by"

    Ticket ||--o{ CheckIn : "scanned as"
    Ticket }o--o| Seat : "assigned to"
```

---

## 2. Model Definitions & Indexes

### User
- `id` (String, PK, cuid)
- `email` (String, Unique) — Index: `[email]`
- `passwordHash` (String, bcrypt 10 rounds)
- `name` (String)
- `phone` (String, Optional)
- `role` (String, default: "ATTENDEE") — Enum: `ATTENDEE`, `ORGANIZER`, `ADMIN` — Index: `[role]`
- `isEmailVerified` (Boolean, default: false)
- `isSuspended` (Boolean, default: false)
- `createdAt`, `updatedAt` (DateTime)

### OrganizerProfile
- `id` (String, PK)
- `ownerId` (String, FK -> User.id) — Index: `[ownerId]`
- `name` (String)
- `slug` (String, Unique) — Index: `[slug]`
- `description`, `logoUrl`, `bannerUrl`, `website`, `supportEmail`, `supportPhone` (String, Optional)
- `isVerified` (Boolean, default: false)

### OrganizerMember
- `id` (String, PK)
- `organizerId` (String, FK -> OrganizerProfile.id)
- `userId` (String, FK -> User.id)
- `role` (String, default: "STAFF") — `OWNER`, `ADMIN`, `STAFF`, `CHECKIN_AGENT`
- Constraints: `@@unique([organizerId, userId])`

### Event
- `id` (String, PK)
- `organizerId` (String, FK -> OrganizerProfile.id) — Index: `[organizerId]`
- `categoryId` (String, FK -> Category.id) — Index: `[categoryId]`
- `venueId` (String, Optional, FK -> Venue.id)
- `title` (String), `slug` (String, Unique) — Index: `[slug]`
- `shortDescription`, `description` (String)
- `categoryName` (String)
- `format` (String, default: "IN_PERSON") — `IN_PERSON`, `ONLINE`, `HYBRID`
- `status` (String, default: "DRAFT") — `DRAFT`, `PUBLISHED`, `CANCELLED`, `COMPLETED`, `ARCHIVED`
- `isFeatured` (Boolean, default: false)
- `city` (String)
- `venueName`, `venueAddress`, `onlineUrl` (String, Optional)
- `startAt`, `endAt` (DateTime)
- `timezone` (String, default: "Asia/Kolkata")
- `coverImage` (String), `galleryImages` (JSON String)
- `agenda` (JSON String), `faqs` (JSON String), `policies` (String)
- Multi-column composite index: `@@index([city, status, startAt])` for high-performance discovery queries.

### TicketType
- `id` (String, PK)
- `eventId` (String, FK -> Event.id) — Index: `[eventId]`
- `name` (String), `description` (String, Optional)
- `category` (String, default: "PAID") — `FREE`, `PAID`, `VIP`, `EARLY_BIRD`, `GROUP`, `DONATION`
- `price` (Float, 0 for free)
- `capacity` (Int)
- `soldCount` (Int, default: 0) — Updated atomically within transactions.
- `minPerOrder` (Int, default: 1), `maxPerOrder` (Int, default: 10)
- `requiresSeating` (Boolean, default: false)

### Order
- `id` (String, PK)
- `orderNumber` (String, Unique) — Index: `[orderNumber]`
- `userId` (String, Optional, FK -> User.id) — Index: `[userId]`
- `eventId` (String, FK -> Event.id) — Index: `[eventId]`
- `promoCodeId` (String, Optional, FK -> PromoCode.id)
- `status` (String, default: "PENDING") — `PENDING`, `COMPLETED`, `CANCELLED`, `REFUNDED`
- `subtotal`, `discountAmount`, `feeAmount`, `taxAmount`, `totalAmount` (Float)
- `attendeeFirstName`, `attendeeLastName`, `attendeeEmail`, `attendeePhone` (String)
- `idempotencyKey` (String, Unique, Optional)

### Ticket
- `id` (String, PK)
- `ticketNumber` (String, Unique) — Index: `[ticketNumber]`
- `orderId` (String, FK -> Order.id) — Index: `[orderId]`
- `eventId` (String, FK -> Event.id) — Index: `[eventId]`
- `ticketTypeId` (String, FK -> TicketType.id)
- `seatId` (String, Optional, FK -> Seat.id)
- `attendeeName`, `attendeeEmail` (String)
- `qrCodeData` (String) — Structured payload for gate scanning.
- `status` (String, default: "VALID") — `VALID`, `CHECKED_IN`, `CANCELLED`, `REFUNDED`
- `checkedInAt` (DateTime, Optional)
- `checkedInBy` (String, Optional)

### CheckIn
- `id` (String, PK)
- `ticketId` (String, FK -> Ticket.id) — Index: `[ticketId]`
- `scannerUserId` (String, Optional)
- `deviceInfo` (String, Optional)
- `scannedAt` (DateTime, default: now)

### Reserved Seating (`Venue`, `SeatingSection`, `Seat`)
- `Seat`: `id`, `sectionId`, `row`, `seatNumber`, `status` (`AVAILABLE`, `HOLD`, `RESERVED`, `BLOCKED`), `priceMultiplier`.
- Constraint: `@@unique([sectionId, row, seatNumber])` prevents double assignment of the same physical seat.

---

## 3. Concurrency & Overselling Defenses
- Inventory decrements/increments and seat state reservations execute exclusively within atomic `prisma.$transaction(async (tx) => ...)`.
- Ticket capacity checks (`ticketType.soldCount + quantity <= ticketType.capacity`) occur inside the active transaction block before updating `soldCount`.
- Seat status transitions from `AVAILABLE` to `RESERVED` are guarded by verification inside the same transaction.
