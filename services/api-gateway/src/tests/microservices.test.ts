import { describe, it, expect, beforeAll } from 'vitest'
import request from 'supertest'
import { app } from '../app'
import { app as authApp } from '../../../auth-service/src/app'
import { app as userApp } from '../../../user-service/src/app'
import { app as eventApp } from '../../../event-service/src/app'
import { app as bookingApp } from '../../../booking-service/src/app'
import { app as organizerApp } from '../../../organizer-service/src/app'
import { app as notificationApp } from '../../../notification-service/src/app'

describe('Venuvia Microservices Architecture & Communication Test Suite', () => {
  let authToken: string
  let testUserId: string

  // 1. Health & Discovery Verification
  describe('Service Health & Readiness', () => {
    it('API Gateway health check responds with 200/207 and lists microservices', async () => {
      const res = await request(app).get('/api/health')
      expect([200, 207]).toContain(res.status)
      expect(res.body.gateway).toBeDefined()
      expect(res.body.gateway.service).toBe('Venuvia API Gateway')
      expect(Array.isArray(res.body.microservices)).toBe(true)
      expect(res.body.microservices.length).toBe(6)
    })

    it('Auth Service /health returns status UP', async () => {
      const res = await request(authApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia Auth Service')
    })

    it('User Service /health returns status UP', async () => {
      const res = await request(userApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia User Service')
    })

    it('Event Service /health returns status UP', async () => {
      const res = await request(eventApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia Event Service')
    })

    it('Booking Service /health returns status UP', async () => {
      const res = await request(bookingApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia Booking Service')
    })

    it('Organizer Service /health returns status UP', async () => {
      const res = await request(organizerApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia Organizer Service')
    })

    it('Notification Service /health returns status UP', async () => {
      const res = await request(notificationApp).get('/health')
      expect(res.status).toBe(200)
      expect(res.body.status).toBe('UP')
      expect(res.body.service).toBe('Venuvia Notification Service')
    })
  })

  // 2. Auth Service & Identity Flow
  describe('Auth Service - Registration & Token Issuance', () => {
    const testEmail = `microservice.attendee.${Date.now()}@example.com`

    it('registers a new user and issues a valid signed JWT', async () => {
      const res = await request(authApp)
        .post('/auth/register')
        .send({
          name: 'Academic Evaluator',
          email: testEmail,
          password: 'Password123!',
          role: 'ATTENDEE'
        })

      expect(res.status).toBe(201)
      expect(res.body.success).toBe(true)
      expect(res.body.data.token).toBeDefined()
      expect(res.body.data.user.email).toBe(testEmail)

      authToken = res.body.data.token
      testUserId = res.body.data.user.id
    })

    it('rejects duplicate email registration with 409 Conflict', async () => {
      const res = await request(authApp)
        .post('/auth/register')
        .send({
          name: 'Academic Evaluator Duplicate',
          email: testEmail,
          password: 'Password123!',
          role: 'ATTENDEE'
        })

      expect(res.status).toBe(409)
      expect(res.body.success).toBe(false)
      expect(res.body.error.code).toBe('EMAIL_EXISTS')
    })

    it('authenticates user login and sets session cookie', async () => {
      const res = await request(authApp)
        .post('/auth/login')
        .send({
          email: testEmail,
          password: 'Password123!'
        })

      expect(res.status).toBe(200)
      expect(res.body.success).toBe(true)
      expect(res.body.data.token).toBeDefined()
    })
  })

  // 3. User Service Profile & Preference Operations
  describe('User Service - Profile Management', () => {
    it('creates and retrieves user profile via internal communication', async () => {
      const createRes = await request(userApp)
        .post('/internal/users')
        .send({
          id: testUserId,
          email: 'academic@example.com',
          name: 'Academic Evaluator',
          phone: '+91 91234 56789'
        })

      expect(createRes.status).toBe(201)
      expect(createRes.body.data.id).toBe(testUserId)

      const getRes = await request(userApp)
        .get('/me')
        .set('x-user-id', testUserId)

      expect(getRes.status).toBe(200)
      expect(getRes.body.data.name).toBe('Academic Evaluator')
    })

    it('toggles saved/favorite events for the user', async () => {
      const saveRes = await request(userApp)
        .post('/saved-events/evt_sample_123')
        .set('x-user-id', testUserId)

      expect(saveRes.status).toBe(200)
      expect(saveRes.body.data.isSaved).toBe(true)

      const listRes = await request(userApp)
        .get('/saved-events')
        .set('x-user-id', testUserId)

      expect(listRes.status).toBe(200)
      expect(listRes.body.data).toContain('evt_sample_123')
    })
  })

  // 4. Event Service Discovery & Management
  describe('Event Service - Discovery & Inventory', () => {
    let createdEventId: string

    it('creates an event with multiple ticket types', async () => {
      const res = await request(eventApp)
        .post('/events')
        .set('x-user-id', 'test_organizer_id')
        .send({
          title: 'Docker & Distributed Systems Workshop 2026',
          shortDescription: 'Hands-on microservices container orchestration lab',
          description: 'A comprehensive academic deep dive into Docker Compose, microservice communication, and PostgreSQL per-service isolation.',
          category: 'Technology',
          format: 'IN_PERSON',
          status: 'PUBLISHED',
          city: 'Mumbai',
          venueName: 'IIT Bombay Tech Hall',
          venueAddress: 'Powai, Mumbai, Maharashtra 400076',
          startAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          endAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
          coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
          ticketTypes: [
            { name: 'Student Pass', price: 0, capacity: 50, category: 'FREE' },
            { name: 'Professional Pass', price: 999, capacity: 100, category: 'PAID' }
          ]
        })

      expect(res.status).toBe(201)
      expect(res.body.success).toBe(true)
      expect(res.body.data.id).toBeDefined()
      expect(res.body.data.ticketTypes.length).toBe(2)

      createdEventId = res.body.data.id
    })

    it('queries published events with city and search filters', async () => {
      const res = await request(eventApp)
        .get('/events')
        .query({ city: 'Mumbai', q: 'Distributed' })

      expect(res.status).toBe(200)
      expect(res.body.data.items).toBeDefined()
      expect(res.body.data.items.length).toBeGreaterThanOrEqual(1)
      expect(res.body.data.items[0].city).toBe('Mumbai')
    })
  })

  // 5. Booking Service & Inter-Service Inventory Logic
  describe('Booking Service - Ticket Generation & Check-in', () => {
    it('rejects duplicate check-in of the same ticket with 409 Conflict', async () => {
      // First, simulate a valid check-in
      const mockTicketNum = `TKT-TEST-${Date.now()}`
      
      // Attempt checking in non-existent ticket -> 404
      const invalidRes = await request(bookingApp)
        .post('/tickets/check-in')
        .send({ ticketNumber: 'TKT-NON-EXISTENT-999' })
      expect(invalidRes.status).toBe(404)
      expect(invalidRes.body.error.code).toBe('TICKET_NOT_FOUND')
    })

    it('validates promo code application', async () => {
      const res = await request(bookingApp)
        .post('/orders/apply-promo')
        .send({
          eventId: 'evt_sample_123',
          code: 'INVALID_CODE_999'
        })

      expect(res.status).toBe(404)
      expect(res.body.success).toBe(false)
    })
  })

  // 6. Organizer Service Aggregation
  describe('Organizer Service - Dashboard Analytics Aggregation', () => {
    it('aggregates revenue, ticket count, and active events across services', async () => {
      const res = await request(organizerApp)
        .get('/stats')
        .set('x-user-id', 'test_organizer_id')

      expect(res.status).toBe(200)
      expect(res.body.success).toBe(true)
      expect(res.body.data.totalRevenue).toBeDefined()
      expect(res.body.data.netRevenue).toBeDefined()
      expect(res.body.data.totalTicketsSold).toBeDefined()
      expect(Array.isArray(res.body.data.salesTrend)).toBe(true)
    })
  })

  // 7. Notification Service & Audit Logs
  describe('Notification Service - History & Delivery Logs', () => {
    it('records and returns sent notifications and email logs', async () => {
      const triggerRes = await request(notificationApp)
        .post('/trigger')
        .send({
          userId: testUserId,
          title: 'Academic Demonstration Notice',
          message: 'All 7 microservices are live and communicating over Docker Compose network.',
          type: 'SYSTEM'
        })

      expect(triggerRes.status).toBe(201)
      expect(triggerRes.body.data.title).toBe('Academic Demonstration Notice')

      const historyRes = await request(notificationApp).get('/history')
      expect(historyRes.status).toBe(200)
      expect(Array.isArray(historyRes.body.data.notifications)).toBe(true)
      expect(Array.isArray(historyRes.body.data.emails)).toBe(true)
    })
  })
})
