# Venuvia — Full-Stack Event Marketplace & Interactive 3D Platform

> An Eventbrite-style event discovery, registration, ticketing, and organizer management platform built with React, TypeScript, Tailwind CSS, Three.js 3D, Node.js Express, and Prisma ORM.

![Venuvia Banner](https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&auto=format&fit=crop&q=80)

---

## 🚀 Key Platform Features

1. **Attendee Discovery & Marketplace:**
   - Multi-city event discovery across India (**Mumbai, Delhi, Bengaluru, Jhansi, Jaipur, Goa, Pune, Hyderabad**).
   - Category filtering with real event counts (Music, Technology, Nightlife, Arts, Food & Drink, etc.).
   - Live keyword search, date ranges (Today, Tomorrow, Weekend, This Month), free/paid filters, and sort options.
   - Interactive 3D hero canvas with floating holographic ticket and pointer parallax.

2. **Ticketing & Checkout Engine:**
   - Atomic concurrency-safe ticket inventory updates preventing overselling during flash sales.
   - Interactive **Reserved Seating Map** (`SeatMapPicker`) with stage visuals and row/seat selection.
   - Instant free registration completion with zero external dependencies.
   - Real server-side fee calculation (5% convenience fee + 18% GST on fees) and promo code engine.
   - Razorpay payment gateway integration boundary with signature verification.

3. **Verifiable E-Tickets & Event-Day Check-in:**
   - Verifiable tickets with unique numbers (`TKT-...`) and rendered QR codes.
   - Mobile-friendly **Gate Check-In Desk** with duplicate check-in prevention (rejects already-scanned tickets with HTTP 409 and logs timestamps).
   - Real-time attendee roster manifest with instant search and one-click **CSV Export**.

4. **Organizer Command Center:**
   - Real-time KPI analytics: Gross Revenue, Tickets Issued, Active Events, and Gate Check-In Rate.
   - 14-day sales trend timeline visualization and recent orders feed.
   - Multi-step event creation wizard: Basics, Date & Location, Story & Media, Ticket Types (VIP, Paid, Free), and Publish/Draft controls.
   - Promotional discount code creator (percentage or fixed amount with usage quotas).

5. **Platform Administration & Security:**
   - Global platform metrics (Gross Merchandise Value, platform fee revenue, registered users).
   - User account moderation and suspension controls.
   - Security audit trail logging sensitive administrative operations.
   - Defense-in-depth security: `bcryptjs` password hashing, JWT Bearer and HttpOnly cookie authentication, strict role-based access control (RBAC), and resource-level authorization.

---

## 💻 Tech Stack

- **Frontend (`apps/web`):** React 18, TypeScript, Vite, React Router 6, Tailwind CSS, Lucide React, Three.js, GSAP, TanStack React Query, Canvas Confetti.
- **Backend (`apps/api`):** Node.js, Express, TypeScript, Zod request validation, Helmet, CORS, Rate Limiting, Cookie Parser, Morgan, QRCode.
- **Database & ORM:** Prisma ORM, SQLite (default for zero-configuration instant local development), PostgreSQL schema (`schema.postgresql.prisma`), migrations, and seed scripts.
- **Shared Package (`packages/shared`):** Shared domain enums, Zod validation schemas, interfaces, DTOs, and constants.
- **Automated Testing:** Vitest, Supertest, React Testing Library, JSDOM.

---

## ⚡ Quick Start on macOS

### Prerequisites
- Node.js v18+ (tested on Node v20 / v22 / v26)
- npm v9+

### 1. Clone & Install Dependencies
```bash
# Clone or navigate to the project directory
cd venuvia

# Install all monorepo dependencies across workspaces
npm install
```

### 2. Configure Environment & Database
```bash
# Copy the environment template
cp .env.example .env

# Initialize and sync the database schema
npm run db:push

# Seed the database with realistic events across Indian cities
npm run db:seed
```

### 3. Start Development Servers
```bash
# Start both Backend API (:5001) and Frontend Web (:5173) concurrently
npm run dev
```

- **Frontend:** [http://localhost:5173](http://localhost:5173)
- **Backend API:** [http://localhost:5001/api](http://localhost:5001/api)
- **API Health Check:** [http://localhost:5001/api/health](http://localhost:5001/api/health)

---

## 🔑 Pre-Seeded Demo Credentials

For zero-friction evaluation, click the **"One-Click Test Profiles"** in the Sign In modal, or log in with:

| Role | Email | Password | Pre-Configured Assets |
| :--- | :--- | :--- | :--- |
| **Platform Administrator** | `admin@venuvia.in` | `Password@123` | Full access to `/admin`, user suspension, GMV stats, audit trail |
| **Organizer (Sunburn Live)** | `karan@sunburn.in` | `Password@123` | Sunburn Arena EDM Mumbai, sales stats, attendee roster, gate scanner |
| **Organizer (TechPulse)** | `priya@techpulse.in` | `Password@123` | India AI Summit Bengaluru, Old Delhi Food Walk |
| **Organizer (Bundelkhand)** | `samar@bundelkhandarts.org` | `Password@123` | Jhansi Amphitheatre classical music (reserved seating), Jaipur Arts |
| **Attendee (Aarav Patel)** | `attendee@venuvia.in` | `Password@123` | Pre-booked tickets with valid QR codes, saved events |

---

## 🧪 Running Automated Tests

Run the comprehensive test suite verifying the 20 end-to-end user journeys in Rule 14:

```bash
# Run all tests across the monorepo
npm run test

# Run backend API integration journey tests
npm run test:api

# Run frontend React component tests
npm run test:web

# Run full monorepo typecheck
npm run typecheck
```

---

## 📦 Production Build

```bash
# Build all workspaces for production
npm run build
```

---

## 📚 Technical Documentation

- [Feature Matrix (Reference to Venuvia)](./docs/FEATURE_MATRIX.md)
- [REST API Documentation](./docs/API_DOCUMENTATION.md)
- [Database Schema & ER Diagrams](./docs/DATABASE_SCHEMA.md)
- [System Architecture](./docs/ARCHITECTURE.md)
- [Technical Interview Defense Guide](./docs/INTERVIEW_GUIDE.md)

---

© 2026 Venuvia India. Built with modern full-stack engineering standards.
