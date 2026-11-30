# Venuvia — Academic Demonstration & Presentation Guide

**Course / Topic:** Distributed Systems, Cloud Architecture & Enterprise Microservices  
**Project:** Venuvia (Live Event Discovery, Management & Ticketing Platform)  
**Architecture:** 6 Independent Domain Microservices + Edge API Gateway + PostgreSQL Database-Per-Service + Redis Event Bus + React 19 Frontend  
**Audience:** Academic Professor, Evaluators, Engineering Panel  

---

## 1. Objectives of the Demonstration

This guide outlines the structured sequence to present the Venuvia Microservices platform to your professor. It proves:
1. **Zero Monolith Coupling:** Every service has its own dedicated Dockerfile, independent entry point, distinct schema, isolated data store, and isolated process space.
2. **Database-Per-Service Compliance:** 6 separate PostgreSQL databases hosted on an enterprise PostgreSQL engine (`venuvia_auth`, `venuvia_user`, `venuvia_event`, `venuvia_booking`, `venuvia_organizer`, `venuvia_notification`).
3. **Synchronous REST via API Gateway:** Edge reverse proxy routing with JWT authentication token validation, rate-limiting, and header propagation.
4. **Asynchronous Event-Driven Pub/Sub:** Redis-backed event bus decoupling order fulfillment from notification dispatch and organizer analytics.
5. **Production Docker Orchestration:** Complete multi-container lifecycle management via Docker Compose (`up`, `ps`, `logs`, health checks).

---

## 2. Pre-Demo Verification Checklist

Before starting the presentation, ensure Docker Desktop is running and verify the environment:

```bash
# 1. Verify Docker daemon is responsive
docker info > /dev/null && echo "Docker is running"

# 2. Verify all 10 containers are up
docker compose ps

# 3. Verify API Gateway Health Check aggregates all 6 microservices
curl -s http://localhost:5001/api/health | jq .
```

---

## 3. Step-by-Step Presentation Script for Your Professor

### Step 1: Architectural Overview (2 minutes)
Open `docs/MICROSERVICES_ARCHITECTURE.md` or display the Mermaid architecture diagram:
- Explain the motivation: Live ticketing creates massive concurrent read traffic during discovery and sharp write spikes during checkout.
- Point out the **Database-per-Service** pattern: explain that no microservice can query another service's tables directly.
- Point out the **Dual-Mode Communication**:
  - Synchronous REST for critical query path (`Booking -> Event` to verify seat capacity).
  - Asynchronous Redis Pub/Sub for background tasks (`order.completed -> Notification` & `Organizer`).

---

### Step 2: Live Docker Infrastructure Inspection (3 minutes)

Open your terminal in front of the evaluator and execute:

```bash
docker compose ps
```
**What to point out:**
- Point out that there are **10 active containers**:
  1. `venuvia-postgres`: PostgreSQL 16 database server.
  2. `venuvia-redis`: Redis 7 in-memory message broker.
  3. `venuvia-api-gateway`: Edge Gateway on port `5001`.
  4. `venuvia-auth-service`: Authentication on port `5002`.
  5. `venuvia-user-service`: User profiles on port `5003`.
  6. `venuvia-event-service`: Event catalog on port `5004`.
  7. `venuvia-booking-service`: Order & Ticket engine on port `5005`.
  8. `venuvia-organizer-service`: Organizer analytics on port `5006`.
  9. `venuvia-notification-service`: Notification log on port `5007`.
  10. `venuvia-web`: React 19 Frontend served via Nginx on port `5173`.

---

### Step 3: Edge API Gateway Health Aggregation (2 minutes)

Execute the health check command:

```bash
curl -s http://localhost:5001/api/health | jq .
```

**Demonstrate to the professor:**
- Show that the API Gateway queries each downstream service's `/health` endpoint concurrently via `Promise.allSettled`.
- Show that each microservice returns its own status (`UP`), URL, and latency in milliseconds.

Sample output:
```json
{
  "status": "healthy",
  "gateway": {
    "service": "Venuvia API Gateway",
    "version": "1.0.0",
    "port": 5001
  },
  "microservices": [
    { "service": "Auth Service", "status": "UP", "latencyMs": 85 },
    { "service": "User Service", "status": "UP", "latencyMs": 78 },
    { "service": "Event Service", "status": "UP", "latencyMs": 82 },
    { "service": "Booking Service", "status": "UP", "latencyMs": 80 },
    { "service": "Organizer Service", "status": "UP", "latencyMs": 79 },
    { "service": "Notification Service", "status": "UP", "latencyMs": 76 }
  ]
}
```

---

### Step 4: Database-Per-Service Inspection (3 minutes)

Prove to the professor that PostgreSQL maintains 6 distinct isolated databases:

```bash
docker exec -it venuvia-postgres psql -U postgres -c "\l"
```

**Demonstrate:**
- Highlight `venuvia_auth`, `venuvia_user`, `venuvia_event`, `venuvia_booking`, `venuvia_organizer`, and `venuvia_notification`.
- Show that `venuvia_booking` owns `Order`, `OrderItem`, and `Ticket` tables, while `venuvia_event` owns `Event`, `TicketType`, and `Venue`.

---

### Step 5: Live End-to-End User Journey (5 minutes)

#### 1. Open the Web Frontend
Open your browser to:
```
http://localhost:5173
```
- Show the interactive 3D Hero stage and multi-city selector (Mumbai, Delhi, Bengaluru, Jhansi, Goa).
- Point out real live event cards populated dynamically from `http://localhost:5001/api/events`.

#### 2. Authenticate as Attendee
Click **Sign In** and use demo credentials:
- **Email:** `priya.sharma@example.com`
- **Password:** `Password123!`
- Demonstrate that the Auth Service issues an HMAC-SHA256 JWT, stored in the client session.

#### 3. Select an Event & Book Tickets
- Click on **Sunburn Arena Mumbai: Electronic Horizon Tour**.
- Select **2x Early Bird GA Tickets** (₹999 each).
- Enter attendee details and click **Pay & Complete Booking**.
- Watch the instant confirmation modal with generated tickets and unique QR codes!

---

### Step 6: Verify Event-Driven Asynchronous Messaging in Docker Logs (3 minutes)

This is the ultimate proof of microservices decoupling. Run:

```bash
docker compose logs -f booking-service notification-service organizer-service
```

**Show the professor the event propagation in real-time:**
1. `venuvia-booking-service` logs:
   ```
   [Booking Service] Order ORD-20261101-ABCD created. Total: ₹2357.64
   [Booking EventBus] Emitted 'order.completed' event.
   ```
2. `venuvia-notification-service` logs:
   ```
   [Notification Service EventBus] Received 'order.completed'.
   [Notification Service] Dispatched Booking Confirmation Email to priya.sharma@example.com.
   ```
3. `venuvia-organizer-service` logs:
   ```
   [Organizer Service EventBus] Received 'order.completed'. Incremented organizer gross revenue.
   ```

---

### Step 7: Automated Test Suite Execution (2 minutes)

Demonstrate that the microservices integration test suite passes completely against the live Docker containers:

```bash
npx vitest run services/api-gateway/src/tests/microservices.test.ts
```

**Show the professor:**
- All 18 microservice integration tests passing cleanly.
- Tests cover Auth registration, JWT verification, profile fetching, event publishing, booking atomic transactions, QR verification, Redis event publishing, and edge gateway error handling.

---

## 4. Key Questions the Professor May Ask & How to Answer

### Q1: Why didn't you keep a single shared database if all services are in Node.js?
> *"A shared database violates the core microservices tenet of loose coupling. If services share tables, a schema migration in the Event domain could inadvertently break the Booking domain. By enforcing the Database-Per-Service pattern with dedicated PostgreSQL databases, each team can independently evolve, optimize, index, and migrate their schema without coordination overhead."*

### Q2: What happens if the Notification Service crashes during a ticket purchase?
> *"The ticket purchase still succeeds completely! Because we use Redis Pub/Sub asynchronous event messaging, the Booking Service writes the Order to PostgreSQL, returns HTTP 201 to the attendee, and publishes `order.completed`. Fault isolation ensures that an outage in email or notifications never blocks revenue-critical ticket sales."*

### Q3: How does the API Gateway prevent unauthenticated requests from hitting internal services?
> *"The API Gateway acts as the security perimeter. It intercepts incoming requests, verifies the JWT signature using `jsonwebtoken`, validates expiration, and extracts the claims (`userId`, `role`, `email`). It then injects trusted `x-user-id` and `x-user-role` headers into the reverse proxy stream forwarded to internal microservices within the private Docker bridge network."*

### Q4: How is data consistency maintained between Event capacity and Booking orders?
> *"When a booking checkout request arrives, the Booking Service makes a synchronous internal REST call to the Event Service to verify ticket inventory and pricing before committing. Upon validation, the Booking Service commits the transaction in `venuvia_booking` and publishes the event to Redis."*

---

## 5. Summary of Deliverables

- **Architecture Document:** [`docs/MICROSERVICES_ARCHITECTURE.md`](file:///Users/harshvardhansingh/Desktop/venuvia.../docs/MICROSERVICES_ARCHITECTURE.md)
- **Demo Script:** [`docs/ACADEMIC_DEMO_GUIDE.md`](file:///Users/harshvardhansingh/Desktop/venuvia.../docs/ACADEMIC_DEMO_GUIDE.md)
- **Compose Manifest:** [`docker-compose.yml`](file:///Users/harshvardhansingh/Desktop/venuvia.../docker-compose.yml)
- **Microservices Directory:** [`services/`](file:///Users/harshvardhansingh/Desktop/venuvia.../services/)
- **Integration Test Suite:** [`services/api-gateway/src/tests/microservices.test.ts`](file:///Users/harshvardhansingh/Desktop/venuvia.../services/api-gateway/src/tests/microservices.test.ts)
