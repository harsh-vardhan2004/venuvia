# Venuvia REST API Documentation

Base URL: `http://localhost:5001/api` (or proxied via frontend at `/api`)  
Version: `1.0.0`  
Standard Response Wrapper:
```json
{
  "success": true,
  "message": "Optional human-readable confirmation",
  "data": { ... }
}
```

Standard RFC 7807 Error Wrapper:
```json
{
  "success": false,
  "error": {
    "code": "STRING_ERROR_CODE",
    "message": "Human readable message",
    "details": {}
  }
}
```

---

## 1. Authentication & User Management

### `POST /api/auth/register`
Creates a new attendee or organizer account.
- **Access:** Public
- **Request Body:**
  ```json
  {
    "name": "Aarav Patel",
    "email": "aarav@example.com",
    "password": "Password@123",
    "role": "ATTENDEE", // or "ORGANIZER"
    "phone": "+91 98765 43210",
    "organizationName": "Optional Brand Name" // required if role is ORGANIZER
  }
  ```
- **Response (201):** User profile, organizer profile (if applicable), and JWT bearer token. Sets HttpOnly session cookie.

### `POST /api/auth/login`
Authenticates existing user with bcrypt password verification.
- **Access:** Public
- **Request Body:**
  ```json
  {
    "email": "aarav@example.com",
    "password": "Password@123"
  }
  ```
- **Response (200):** User profile, active organizer profile, and JWT token.

### `GET /api/auth/me`
Retrieves currently authenticated user's session profile, stats, and owned organizer metadata.
- **Access:** Bearer Token / Session Cookie

### `POST /api/auth/logout`
Clears session cookie and invalidates client session.
- **Access:** Public

---

## 2. Event Discovery & Public Operations

### `GET /api/events`
Query, search, filter, and paginate published events across India.
- **Access:** Public
- **Query Parameters:**
  - `q` (string): Keyword search in title, description, category, city, organizer name.
  - `city` (string): Filter by Indian city (e.g. `Jhansi`, `Mumbai`, `Delhi`, `Bengaluru`).
  - `category` (string): Filter by event category (`Music`, `Technology`, etc.).
  - `dateRange` (enum): `today`, `tomorrow`, `this_weekend`, `this_month`, `all`.
  - `freeOnly` (boolean): `true` to return only free-entry events.
  - `format` (enum): `IN_PERSON`, `ONLINE`, `HYBRID`.
  - `sortBy` (enum): `upcoming`, `popular`.
  - `page` (number): Default `1`.
  - `limit` (number): Default `12`, max `50`.

### `GET /api/events/:id`
Retrieves full event details, ticket types, capacity, remaining inventory, reserved seating layout (if applicable), FAQs, agenda, and organizer profile.
- **Access:** Public (detects current user session to report `isSaved`).

### `GET /api/events/categories`
Returns all event categories with real-time published event counts.
- **Access:** Public

### `POST /api/events/:id/save`
Toggles saving/favoriting an event for the authenticated user.
- **Access:** Authenticated Attendee

### `GET /api/events/saved`
Lists all events saved by the authenticated user.
- **Access:** Authenticated Attendee

---

## 3. Organizer Event Lifecycle

### `POST /api/events`
Creates a draft or published event with multiple ticket types in an atomic transaction.
- **Access:** Authenticated Organizer or Admin
- **Request Body:** (Validated via `CreateEventSchema`)
  ```json
  {
    "title": "Goa Beachfront Sunset Tech Mixer",
    "shortDescription": "Networking evening by the Arabian sea",
    "description": "Full story, schedule, lineup...",
    "category": "Technology",
    "city": "Goa",
    "format": "IN_PERSON",
    "status": "PUBLISHED", // or "DRAFT"
    "startAt": "2026-11-01T18:00:00.000Z",
    "endAt": "2026-11-01T22:00:00.000Z",
    "coverImage": "https://...",
    "ticketTypes": [
      {
        "name": "General Admission",
        "price": 499,
        "capacity": 100,
        "minPerOrder": 1,
        "maxPerOrder": 5
      }
    ]
  }
  ```

### `PUT /api/events/:id`
Updates event details with ownership verification.
- **Access:** Event Organizer Owner or Admin

### `POST /api/events/:id/publish`
Transitions event status from `DRAFT` to `PUBLISHED` (requires at least 1 ticket type).
- **Access:** Event Organizer Owner or Admin

### `POST /api/events/:id/unpublish`
Transitions event status from `PUBLISHED` to `DRAFT`.
- **Access:** Event Organizer Owner or Admin

---

## 4. Orders, Checkout & Payments

### `POST /api/orders`
Atomic checkout reservation:
1. Validates event is `PUBLISHED`.
2. Validates ticket quantity boundaries (`minPerOrder <= quantity <= maxPerOrder`).
3. Atomically verifies available inventory (`capacity - soldCount >= quantity`).
4. Locks selected seats (if seating-enabled).
5. Validates and applies promo code (checks expiry and usage limits).
6. Calculates subtotal, discount, 5% platform fee, and 18% GST on fee.
7. Generates verifiable `Ticket` records with signed QR code payloads.
8. If free event: immediately marks order as `COMPLETED`.
9. If paid: marks order as `PENDING` awaiting payment confirmation.
- **Access:** Public / Authenticated Attendee

### `POST /api/orders/verify-payment`
Verifies payment completion (Razorpay webhook / transaction verification) and activates tickets.
- **Access:** Order Owner or Staff

### `POST /api/orders/apply-promo`
Validates a promotional discount code for an event and returns discount calculation preview.
- **Access:** Public

### `GET /api/orders/my-orders`
Retrieves all orders placed by the authenticated attendee.
- **Access:** Authenticated Attendee

### `GET /api/orders/:id`
Retrieves single order breakdown. Enforces resource authorization (only owner, event organizer, or admin can access).
- **Access:** Order Owner, Event Organizer, or Admin

### `POST /api/orders/:id/cancel`
Self-serve cancellation up to 24 hours prior to event start. Restocks ticket capacity and frees reserved seats atomically.
- **Access:** Order Owner

---

## 5. Tickets & Gate Operations

### `GET /api/tickets/my-tickets`
Returns all valid e-tickets for the attendee with rendered data-URL QR codes ready for gate scanning.
- **Access:** Authenticated Attendee

### `GET /api/tickets/:id`
Returns single ticket pass view with venue directions and QR code.
- **Access:** Ticket Owner, Event Organizer, or Admin

### `POST /api/tickets/check-in`
Live gate scanner endpoint.
- Validates ticket identifier.
- Verifies ticket belongs to event.
- **Duplicate check-in prevention:** Returns `409 ALREADY_CHECKED_IN` if ticket was previously checked in, displaying original check-in timestamp and attendee name.
- If valid: marks ticket as `CHECKED_IN` and logs `CheckIn` entry with gate staff ID.
- **Access:** Event Organizer Staff or Admin

---

## 6. Organizer Analytics & Promotion

### `GET /api/organizer/stats`
Returns real-time dashboard metrics: Gross Sales, Tickets Sold, Total Orders, Active Events, Gate Check-in Rate, recent orders, and 14-day sales trend timeline.
- **Access:** Authenticated Organizer

### `GET /api/organizer/events`
Returns all events owned by organizer with real sales figures, capacity ratios, and revenue.
- **Access:** Authenticated Organizer

### `GET /api/organizer/events/:eventId/attendees`
Returns full attendee manifest with search and check-in filter.
- **Access:** Event Organizer or Admin

### `GET /api/organizer/promos` & `POST /api/organizer/promos`
Lists and creates discount codes with usage quotas and expiry dates.
- **Access:** Authenticated Organizer

---

## 7. Platform Administration

### `GET /api/admin/stats`
Platform-wide GMV, platform take revenue, total registered accounts, total organizers, and total published events.
- **Access:** Admin Role strictly

### `GET /api/admin/users`
Lists user accounts with order counts, organizer memberships, and search.
- **Access:** Admin Role strictly

### `POST /api/admin/users/:id/toggle-suspension`
Suspends or restores user account and logs action to audit trail.
- **Access:** Admin Role strictly

### `PATCH /api/admin/events/:id/moderate`
Moderates event status (`PUBLISHED`, `DRAFT`, `CANCELLED`) or toggles featured status.
- **Access:** Admin Role strictly

### `GET /api/admin/audit-logs`
Security audit trail of administrative and moderation actions.
- **Access:** Admin Role strictly
