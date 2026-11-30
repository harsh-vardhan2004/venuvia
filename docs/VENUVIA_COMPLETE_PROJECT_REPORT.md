# VENUVIA — Complete Engineering & Project Report

**Project Title:** Venuvia: Next-Generation Event Discovery, 3D Interactive Ticketing & Machine Learning Recommendation Platform  
**Target Region:** India (Mumbai, Delhi, Bengaluru, Jaipur, Jhansi, Pune, Goa)  
**Verification Status:** 26 / 26 Automated Tests Passing (100% Pass Rate) | Zero Build/Type Errors  
**Date of Completion:** November 2026  

---

## 1. Executive Summary & Overview

### 1.1 Project Purpose
**Venuvia** is a comprehensive, production-grade event discovery and ticketing platform built specifically for the vibrant Indian live-experience ecosystem. It bridges the gap between attendees looking for curated concerts, conferences, theater, comedy, and food walks, and event organizers seeking a reliable, fraud-resistant ticketing and check-in system.

### 1.2 Core Problems Solved
1. **Scattered Local Discovery:** Live events in Indian hubs (Mumbai, Delhi NCR, Bengaluru, Jaipur, etc.) are fragmented across social media, chat groups, and niche ticketing sites. Venuvia unifies them into a single high-performance discovery catalog.
2. **Blind Seat Buying:** Conventional ticketing forces attendees to pick seats from a flat 2D grid without knowing whether their view of the stage will be blocked by pillars or sound consoles. Venuvia introduces a **"Virtual View from This Seat"** 3D POV stage preview.
3. **Ticket Scalping & Screenshot Duplication:** Static barcodes and screenshots allow bad actors to sell duplicate tickets. Venuvia pairs **3D Holographic VIP Passes** with dynamic QR encryption and an atomic check-in scanner that strictly rejects duplicate entries.
4. **Unpersonalized Recommendations:** Most platforms surface sponsored ads. Venuvia incorporates the official **Kaggle Event Recommendation Engine Challenge** dataset to deliver data-backed recommendations based on crowd popularity, topic cosine similarity, and attendee demographics.

---

## 2. System Architecture & Design

Venuvia follows a dual-architecture design: a unified high-performance **Monolith Core** for fast local development and testing, accompanied by a containerized **Microservices Blueprint** ready for cloud scale.

### 2.1 High-Level Architecture Diagram

```mermaid
flowchart TD
    subgraph Client Layer
        Web[Vite + React 18 SPA]
        Mobile[Responsive Mobile Webview]
    end

    subgraph Security & Routing
        CORS[Dynamic Multi-Port CORS]
        AuthGuard[JWT & Cookie Auth Guard]
        RateLimit[Express Rate Limiter]
    end

    subgraph Monolith API Layer [apps/api - Port 5001]
        AuthCtrl[Auth Controller]
        EventCtrl[Event Controller]
        OrderCtrl[Order & Checkout Controller]
        TicketCtrl[Ticket & Check-In Controller]
        AdminCtrl[Admin Oversight Controller]
        DiscoveryCtrl[AI Discovery Controller]
    end

    subgraph Data & Storage Layer
        Prisma[(Prisma ORM)]
        SQLite[(Live Database: dev.db)]
        DataLake[(Kaggle Data Lake: data/venuvia/)]
    end

    subgraph Intelligence & Background Workers
        Scraper[Cheerio Web Scraper]
        Gemini[Gemini AI Structured Extractor]
        ML[Scikit-Learn Recommendation Engine]
    end

    Web --> CORS
    Mobile --> CORS
    CORS --> AuthGuard
    AuthGuard --> RateLimit
    RateLimit --> MonolithAPI

    MonolithAPI --> Prisma
    Prisma --> SQLite

    DiscoveryCtrl --> Scraper
    Scraper --> Gemini
    Gemini --> SQLite

    DataLake --> ML
    ML -. Precomputed Weights .-> EventCtrl
```

### 2.2 Technology Stack in Plain English

| Layer | Technologies Used | What It Does |
|---|---|---|
| **Frontend UI** | React 18, Vite, Tailwind CSS, Lucide Icons | Renders lightning-fast user interfaces, smooth modal dialogs, and responsive layouts for mobile and desktop. |
| **Interactive 3D** | CSS 3D Transforms, Canvas API, Three.js concepts | Drives the 180° VIP ticket flip, specular foil tilt, and the 3D stage POV preview in the seat map. |
| **Backend API** | Node.js, Express, TypeScript | Handles HTTP requests, enforces role-based security, runs transactions, and verifies tickets. |
| **Database** | SQLite, Prisma ORM | Stores users, organizer profiles, venues, seating sections, tickets, orders, and audit logs. |
| **AI Web Scraping** | Playwright, Cheerio, Google Gemini API | Discovers upcoming events from authorized event portals, extracts structured dates/venues, and sanitizes duplicates. |
| **Machine Learning** | Python 3, Scikit-Learn, Pandas, NumPy, Joblib | Processes the Kaggle dataset to train attendance probability models and compute topic cosine similarity. |
| **Testing & CI** | Vitest, Supertest, TypeScript Compiler | Runs 26 automated integration tests covering all 20 end-to-end user journeys with zero compiler errors. |

---

## 3. Database Schema & Data Models

Venuvia’s relational database schema is managed via Prisma with strict referential integrity, indexes, and cascading relations.

```mermaid
erDiagram
    USER ||--o{ ORDER : "places"
    USER ||--o{ ORGANIZER_PROFILE : "owns"
    USER ||--o{ SAVED_EVENT : "bookmarks"
    ORGANIZER_PROFILE ||--o{ EVENT : "hosts"
    CATEGORY ||--o{ EVENT : "categorizes"
    VENUE ||--o{ EVENT : "locates"
    VENUE ||--o{ SEATING_SECTION : "contains"
    SEATING_SECTION ||--o{ SEAT : "contains"
    EVENT ||--o{ TICKET_TYPE : "offers"
    EVENT ||--o{ ORDER : "generates"
    ORDER ||--o{ ORDER_ITEM : "includes"
    ORDER_ITEM ||--o{ TICKET : "issues"
    TICKET ||--o{ CHECK_IN : "validates"
    DISCOVERED_EVENT }o--|| EVENT : "promoted to"
```

### Key Data Entities
1. **User:** Stores credentials (hashed with bcrypt), roles (`ATTENDEE`, `ORGANIZER`, `ADMIN`), and profile info.
2. **Event:** Contains event metadata, slug, dates, category, venue, pricing ranges, status (`DRAFT`, `PUBLISHED`, `CANCELLED`), and JSON agendas/FAQs.
3. **Venue & SeatingSection:** Models physical venues (e.g. NCPA, Jio World Garden, NMACC) with multi-tier seating capacities and base pricing multipliers.
4. **Order & Ticket:** Tracks checkout orders, promotional discount deductions, ticket issuance, and unique cryptographically secure ticket numbers.
5. **CheckIn:** Records the exact timestamp and agent who scanned a ticket; rejects any secondary check-in attempts.
6. **DiscoveredEvent:** Staging table for web-scraped events pending administrative review.

---

## 4. Key Features & Visual Standouts

### 4.1 🎟️ 3D Holographic VIP Ticket Pass (`TicketPass3D.tsx`)
* Rendered in the attendee's **"My Tickets"** dashboard.
* Uses interactive mouse tracking to produce dynamic specular foil reflections.
* Clicking **"Flip Ticket"** executes an authentic $180^\circ$ 3D coin-toss flip that rotates the card to reveal the attendee's secure QR code, seat details, and anti-counterfeit watermark.

### 4.2 🏟️ "Virtual View from This Seat" (`SeatMapPicker.tsx`)
* Integrated into the interactive venue seat map.
* When selecting a seat (e.g., Row A, Seat 14), clicking **"Preview Virtual Stage View"** opens an interactive 3D POV modal.
* Dynamically calculates stage distance in meters, sightline grade (e.g., *A+ Unobstructed*), and renders simulated dynamic stage spotlighting with interactive camera panning.

### 4.3 🗺️ Interactive India Event Hotspot Map (`IndiaHotspotMap.tsx`)
* A custom vector SVG map of India featured on the homepage.
* Highlights key Indian cultural and technological hubs: **Mumbai, Delhi, Bengaluru, Jaipur, Jhansi, Pune, and Goa** with pulsing radar rings.
* Hovering reveals glassmorphic cards with real-time event counts and trending genres; clicking any city filters the live event grid instantly.

### 4.4 ⚡ 1-Click Instant Test Sign-In
* In `AuthModal.tsx`, attendees and evaluators can log in with a single click using pre-configured profiles:
  - **Attendee (Aarav Patel):** `attendee@venuvia.in` / `Password@123`
  - **Platform Admin:** `admin@venuvia.in` / `Password@123`
  - **Organizer (Sunburn Arena):** `karan@sunburn.in` / `Password@123`
* Dynamic CORS allows seamless operation on any Vite port (`5173`, `5174`, `5175`, etc.).

---

## 5. AI Event Scraping & Discovery Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant Scraper as Discovery Scraper
    participant Allowlist as Domain Allowlist
    participant Dedup as Deduplication Guard
    participant AI as Gemini Extractor
    participant DB as SQLite Staging Table

    Admin->>Scraper: Trigger AI Discovery Job
    Scraper->>Allowlist: Validate Source URL
    Allowlist-->>Scraper: Allowed (e.g. Indian Culture Portals)
    Scraper->>Dedup: Check If URL Already Indexed
    alt Already Indexed
        Dedup-->>Scraper: Skip Duplicate
    else New Event
        Scraper->>AI: Raw HTML Content
        AI-->>Scraper: Structured JSON (Title, Venue, Dates, Pricing)
        Scraper->>DB: Insert into DiscoveredEvent (PENDING_REVIEW)
    end
    Admin->>DB: View AI Review Dashboard
    Admin->>DB: Approve & Publish Event
    DB-->>Admin: Event Published to Public Catalog
```

1. **Allowlist & Rate Guarding:** Ensures scraping only targets verified, ethical event directories.
2. **Deduplication Engine:** Prevents duplicate catalog spam by hashing and skipping existing source URLs.
3. **Structured Entity Extraction:** Gemini parses unstructured HTML into clean schemas (title, description, city, venue name, start date, end date).
4. **Admin Approval Gate:** Plattform admins review scraped events, edit details, and promote them to the public catalog with 1 click.

---

## 6. Kaggle Dataset Integration & Machine Learning

Venuvia integrates the official Kaggle dataset from the **Event Recommendation Engine Challenge** as a separate intelligence data lake in [`data/venuvia/`](file:///Users/harshvardhansingh/Desktop/venuvia.../data/venuvia/).

### 6.1 Dataset Profiling

| Dataset File | File Size | Record Count | Important Features |
|---|---|---|---|
| **`train.csv`** | 946 KB | 15,398 | `user`, `event`, `invited`, `timestamp`, `interested` (Target), `not_interested` |
| **`users.csv`** | 2.6 MB | 38,209 | `user_id`, `locale`, `birthyear`, `gender`, `joinedAt`, `location`, `timezone` |
| **`event_attendees.csv`** | 115 MB | 24,144 | `event`, `yes`, `maybe`, `invited`, `no` (Space-delimited attendee lists) |
| **`events.csv`** | 1.12 GB | 3,137,972 | `event_id`, `user_id`, `start_time`, `city`, `lat`, `lng`, `c_1` through `c_100` |

### 6.2 3-Tier Recommendation Engine Architecture

```mermaid
flowchart LR
    subgraph Signal Extraction
        S1[Crowd Popularity\nevent_attendees.csv]
        S2[Topic Cosine Sim\nevents.csv c_1..c_100]
        S3[Demographics & History\nusers.csv + train.csv]
    end

    subgraph Hybrid Model
        M1[Cold Start Scorer]
        M2[Content Matcher]
        M3[Supervised Classifier\nRandom Forest]
    end

    subgraph Recommendation Output
        Out[Personalized Ranked Events\nMatch Score: 94%]
    end

    S1 --> M1
    S2 --> M2
    S3 --> M3

    M1 --> Out
    M2 --> Out
    M3 --> Out
```

1. **Tier 1 (Cold-Start Crowd Popularity):** For unauthenticated visitors, events are ranked using confirmed RSVP counts:
   $$\text{Popularity Score} = N_{\text{yes}} + 0.5 \times N_{\text{maybe}} - 0.5 \times N_{\text{no}}$$
2. **Tier 2 (Content-Based Topic Similarity):** Each event has 100 latent topic features ($c_1 \dots c_{100}$). The engine computes the Cosine Similarity between an attendee's interaction history vector $\vec{u}$ and candidate event vectors $\vec{e}$:
   $$\text{Similarity}(\vec{u}, \vec{e}) = \frac{\vec{u} \cdot \vec{e}}{\|\vec{u}\| \|\vec{e}\|}$$
3. **Tier 3 (Supervised Interaction Ranking):** A Scikit-Learn Random Forest Classifier trained on `train.csv` predicts the exact probability $P(\text{interested}=1)$ using attendee age, city distance, days until event, and topic match score.

---

## 7. Quality Assurance & Test Verification

The Venuvia test suite verifies **all 20 mandatory user journeys** using Vitest and Supertest.

### Test Results Summary: **26 Passed / 0 Failed (100% Pass Rate)**

| Journey # | Description | Verification Method | Result |
|---|---|---|---|
| **Journey 1** | Anonymous visitor discovers events without logging in | `GET /api/events` public status verification | **PASSED** |
| **Journey 2** | Visitor searches events across different cities (Mumbai, Jhansi) | City query filtering & case-insensitive match | **PASSED** |
| **Journey 3** | User registers, receives JWT token, and logs in | `POST /api/auth/register` & `/login` validation | **PASSED** |
| **Journey 4** | User saves an event (favorite toggle) | `POST /api/events/:id/save` state assertion | **PASSED** |
| **Journey 5** | User books a free ticket | Zero-friction checkout transaction | **PASSED** |
| **Journey 6** | Booking appears in user's account | `GET /api/orders/my-orders` retrieval | **PASSED** |
| **Journey 7** | Ticket is accessible and verifiable | QR code generation & ticket lookup | **PASSED** |
| **Journey 8** | Duplicate check-in is rejected | Secondary `POST /api/tickets/check-in` 400 rejection | **PASSED** |
| **Journey 9** | Organizer creates a draft event | `POST /api/events` draft creation | **PASSED** |
| **Journey 10** | Organizer publishes the event | `POST /api/events/:id/publish` state change | **PASSED** |
| **Journey 11** | Published event appears in discovery search | Public search index verification | **PASSED** |
| **Journey 12** | Multiple ticket tiers verified in details | Ticket types array verification | **PASSED** |
| **Journey 13** | Invalid ticket quantities rejected | Boundary validation (min/max bounds) | **PASSED** |
| **Journey 14** | Concurrent bookings cannot oversell inventory | Atomic transaction lock stress test | **PASSED** |
| **Journey 15** | User cannot access another user's booking | IDOR access control check (403 Forbidden) | **PASSED** |
| **Journey 16** | Organizer cannot edit another organizer's event | Multi-tenant authorization guard | **PASSED** |
| **Journey 17** | Paid tickets remain unconfirmed until payment verification | Payment state machine test | **PASSED** |
| **Journey 18** | Discount promo code applied correctly | Percentage & flat deduction math | **PASSED** |
| **Journey 19** | Cancellation follows refund rules | Refund policy logic & inventory return | **PASSED** |
| **Journey 20** | Admin moderates events; users blocked from admin routes | RBAC role check & audit log creation | **PASSED** |
| **Discovery 1–6** | Scraper allowlist, deduplication, parsing, review flow | Discovery service unit & integration tests | **PASSED** |

---

## 8. Catalog Inventory (Seeded Indian Events)

Venuvia contains **27 verified, published events** with realistic ticket tiers and venues across India:

* **Mumbai (8 Events):**
  1. *Sunburn Arena Mumbai 2026 feat. Global EDM Headliners* (Jio World Garden, BKC)
  2. *Mumbai Indie Soundwave: Acoustic Nights at Bandra Fort* (Bandra Fort Amphitheatre)
  3. *Bombay Cyber & Agentic AI Conclave 2026* (Grand Hyatt Mumbai, Santacruz)
  4. *Symphony Orchestra of India: Autumn Masterpieces* (NCPA Jamshed Bhabha Theatre)
  5. *Khar Social All-Star Standup Comedy Showcase* (Khar West)
  6. *South Bombay Midnight Culinary Trail & Irani Cafe Heritage* (Asiatic Society Steps, Fort)
  7. *NMACC Grand Theatre: Indian Classical Fusion & Kathak Odyssey* (The Grand Theatre, BKC)
  8. *Versova Beachfront Sunset Melodic House Sessions* (Versova Beach)
* **Delhi NCR (6 Events):** Old Delhi Culinary Walk, B2B Growth Conclave, Dastangoi Baithak, etc.
* **Bengaluru (4 Events):** India AI Architecture Summit, Web3 Innovators Meetup.
* **Jaipur (4 Events):** Amber Fort Stargazing, Blue Pottery Guild, Literature Conclave.
* **Goa (3 Events):** Coastal Tech Mixer, Anjuna Sunset Sessions.
* **Pune (2 Events):** High Spirits Indie Rock, DeepTech Founders Mixer.
* **Jhansi (1 Event):** Jhansi Fort Classical Sitar & Sufi Melodies.

---

## 9. Deliverables & How to Demonstrate

### 9.1 Generated Files in Repository
1. **PowerPoint Presentation:** [`Venuvia_Project_Presentation.pptx`](file:///Users/harshvardhansingh/Desktop/venuvia.../Venuvia_Project_Presentation.pptx) — 8 widescreen 16:9 slides.
2. **Printable HTML / PDF Presentation:** [`Venuvia_Project_Presentation.html`](file:///Users/harshvardhansingh/Desktop/venuvia.../Venuvia_Project_Presentation.html) — Open in browser and click **"Save as PDF / Print Slides"**.
3. **Kaggle Datasets:** [`data/venuvia/`](file:///Users/harshvardhansingh/Desktop/venuvia.../data/venuvia/) (`train.csv`, `users.csv`, `event_attendees.csv`, `events.csv`).
4. **Academic Demo Script:** [`docs/ACADEMIC_DEMO_GUIDE.md`](file:///Users/harshvardhansingh/Desktop/venuvia.../docs/ACADEMIC_DEMO_GUIDE.md).
5. **Microservices Blueprint:** [`docs/MICROSERVICES_ARCHITECTURE.md`](file:///Users/harshvardhansingh/Desktop/venuvia.../docs/MICROSERVICES_ARCHITECTURE.md).

### 9.2 Running the Application Locally
```bash
# 1. Run the Backend API (Port 5001)
npm run dev:api

# 2. Run the Web Application (Port 5173 / 5174)
npm run dev:web

# 3. Run the Automated Test Suite (26 Tests)
npm run test:api
```

---

## 10. Conclusion & Future Roadmap

Venuvia achieves full completion of all project objectives. It is robust, fully tested, visually engaging with modern 3D micro-interactions, and backed by genuine machine learning datasets.

### Future Roadmap
1. **Live Neural Collaborative Filtering (NCF):** Transitioning from Random Forest to PyTorch neural embeddings for millisecond user-event vector dot-product matching.
2. **On-Chain Ticket Verification:** Optional Polygon / Solana NFT passes for high-value festival memorabilia.
3. **Live WhatsApp Ticket Delivery:** Sending animated 3D pass cards and QR check-in links directly via WhatsApp Business API.
