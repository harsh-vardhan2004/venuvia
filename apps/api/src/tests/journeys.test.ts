import { describe, it, expect, beforeAll } from 'vitest'
import request from 'supertest'
import { app } from '../app'
import { prisma } from '../prisma'

describe('Venuvia Core User Journeys (Rule 14 Verification)', () => {
  let attendeeToken: string
  let attendeeUser: any
  let secondUserToken: string
  let secondUser: any
  let organizerToken: string
  let organizerUser: any
  let otherOrganizerToken: string
  let otherOrganizerUser: any
  let adminToken: string
  let testEvent: any
  let freeTicketType: any
  let paidTicketType: any
  let createdBooking: any
  let createdTicketNumber: string

  beforeAll(async () => {
    // 1. Authenticate with seeded users
    const adminRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@venuvia.in', password: 'Password@123' })
    adminToken = adminRes.body.data.token

    const orgRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'karan@sunburn.in', password: 'Password@123' })
    organizerToken = orgRes.body.data.token
    organizerUser = orgRes.body.data.user

    const otherOrgRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'priya@techpulse.in', password: 'Password@123' })
    otherOrganizerToken = otherOrgRes.body.data.token
    otherOrganizerUser = otherOrgRes.body.data.user

    // Fetch an event for tests
    const event = await prisma.event.findFirst({
      where: { city: 'Jhansi' },
      include: { ticketTypes: true }
    })
    if (event) {
      await prisma.event.update({
        where: { id: event.id },
        data: {
          startAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
          endAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000)
        }
      })
    }
    testEvent = await prisma.event.findUnique({
      where: { id: event!.id },
      include: { ticketTypes: true }
    })
    freeTicketType = testEvent?.ticketTypes.find((t: any) => t.price === 0)
    paidTicketType = testEvent?.ticketTypes.find((t: any) => t.price > 0)
  })

  // Journey 1: A visitor discovers events without logging in
  it('Journey 1: A visitor discovers events without logging in', async () => {
    const res = await request(app).get('/api/events')
    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.items).toBeInstanceOf(Array)
    expect(res.body.data.items.length).toBeGreaterThan(0)
  })

  // Journey 2: A visitor searches for events in a different city
  it('Journey 2: A visitor searches for events in a different city (Jhansi, Mumbai)', async () => {
    const resJhansi = await request(app).get('/api/events?city=Jhansi')
    expect(resJhansi.status).toBe(200)
    expect(resJhansi.body.success).toBe(true)
    expect(resJhansi.body.data.items.every((e: any) => e.city === 'Jhansi')).toBe(true)

    const resMumbai = await request(app).get('/api/events?city=Mumbai')
    expect(resMumbai.status).toBe(200)
    expect(resMumbai.body.data.items.every((e: any) => e.city === 'Mumbai')).toBe(true)
  })

  // Journey 3: A user registers and logs in
  it('Journey 3: A user registers and logs in', async () => {
    const email = `newuser_${Date.now()}@example.com`
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Dev Tester',
        email,
        password: 'Password@123',
        role: 'ATTENDEE'
      })
    expect(regRes.status).toBe(201)
    expect(regRes.body.success).toBe(true)
    expect(regRes.body.data.token).toBeDefined()

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email, password: 'Password@123' })
    expect(loginRes.status).toBe(200)
    expect(loginRes.body.success).toBe(true)
    attendeeToken = loginRes.body.data.token
    attendeeUser = loginRes.body.data.user

    // Register a second user for authorization boundary testing
    const secondRegRes = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Second Attendee',
        email: `second_${Date.now()}@example.com`,
        password: 'Password@123',
        role: 'ATTENDEE'
      })
    secondUserToken = secondRegRes.body.data.token
    secondUser = secondRegRes.body.data.user
  })

  // Journey 4: A user saves an event
  it('Journey 4: A user saves an event (favorite toggle)', async () => {
    const saveRes = await request(app)
      .post(`/api/events/${testEvent.id}/save`)
      .set('Authorization', `Bearer ${attendeeToken}`)
    expect(saveRes.status).toBe(200)
    expect(saveRes.body.data.isSaved).toBe(true)

    // Saved events appear in user's saved list
    const listRes = await request(app)
      .get('/api/events/saved')
      .set('Authorization', `Bearer ${attendeeToken}`)
    expect(listRes.status).toBe(200)
    expect(listRes.body.data.some((e: any) => e.id === testEvent.id)).toBe(true)
  })

  // Journey 5: A user books a free ticket
  it('Journey 5: A user books a free ticket', async () => {
    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        eventId: testEvent.id,
        items: [
          {
            ticketTypeId: freeTicketType.id,
            quantity: 1
          }
        ],
        attendee: {
          firstName: 'Dev',
          lastName: 'Tester',
          email: attendeeUser.email,
          phone: '+91 99999 11111'
        }
      })

    expect(orderRes.status).toBe(201)
    expect(orderRes.body.success).toBe(true)
    expect(orderRes.body.data.status).toBe('COMPLETED') // Free order completes automatically
    expect(orderRes.body.data.totalAmount).toBe(0)
    expect(orderRes.body.data.tickets.length).toBe(1)
    createdBooking = orderRes.body.data
    createdTicketNumber = orderRes.body.data.tickets[0].ticketNumber
  })

  // Journey 6: The booking appears in the user's account
  it('Journey 6: The booking appears in the user\'s account', async () => {
    const res = await request(app)
      .get('/api/orders/my-orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
    expect(res.status).toBe(200)
    expect(res.body.data.some((o: any) => o.id === createdBooking.id)).toBe(true)
  })

  // Journey 7: The ticket is accessible and verifiable
  it('Journey 7: The ticket is accessible and verifiable', async () => {
    const res = await request(app)
      .get('/api/tickets/my-tickets')
      .set('Authorization', `Bearer ${attendeeToken}`)
    expect(res.status).toBe(200)
    const ticket = res.body.data.find((t: any) => t.ticketNumber === createdTicketNumber)
    expect(ticket).toBeDefined()
    expect(ticket.qrCodeImage).toBeDefined()
    expect(ticket.status).toBe('VALID')
  })

  // Journey 8: A duplicate check-in is rejected!
  it('Journey 8: A duplicate check-in is rejected', async () => {
    // 1st Check-in scan by organizer/admin succeeds
    const firstCheckIn = await request(app)
      .post('/api/tickets/check-in')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        ticketNumber: createdTicketNumber,
        eventId: testEvent.id
      })
    expect(firstCheckIn.status).toBe(200)
    expect(firstCheckIn.body.success).toBe(true)
    expect(firstCheckIn.body.ticket.status).toBe('CHECKED_IN')

    // 2nd Check-in scan must be rejected with 409 Conflict
    const secondCheckIn = await request(app)
      .post('/api/tickets/check-in')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        ticketNumber: createdTicketNumber,
        eventId: testEvent.id
      })
    expect(secondCheckIn.status).toBe(409)
    expect(secondCheckIn.body.error.code).toBe('ALREADY_CHECKED_IN')
  })

  // Journey 9: An organizer creates a draft event
  let draftEventId: string
  it('Journey 9: An organizer creates a draft event', async () => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
    const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    const res = await request(app)
      .post('/api/events')
      .set('Authorization', `Bearer ${organizerToken}`)
      .send({
        title: 'Goa Coastal Tech Sunset Mixer',
        shortDescription: 'Founders and developers networking by the beach in North Goa.',
        description: 'An informal evening gathering to talk distributed systems, agents, and venture building.',
        category: 'Technology',
        city: 'Goa',
        format: 'IN_PERSON',
        status: 'DRAFT',
        startAt: tomorrow.toISOString(),
        endAt: nextWeek.toISOString(),
        coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200',
        ticketTypes: [
          {
            name: 'General Pass',
            price: 499,
            capacity: 50,
            minPerOrder: 1,
            maxPerOrder: 4
          },
          {
            name: 'VIP Beachfront Table',
            price: 1999,
            capacity: 10,
            minPerOrder: 1,
            maxPerOrder: 2
          }
        ]
      })

    expect(res.status).toBe(201)
    expect(res.body.data.status).toBe('DRAFT')
    draftEventId = res.body.data.id
  })

  // Journey 10: The organizer publishes the event
  it('Journey 10: The organizer publishes the event', async () => {
    const res = await request(app)
      .post(`/api/events/${draftEventId}/publish`)
      .set('Authorization', `Bearer ${organizerToken}`)

    expect(res.status).toBe(200)
    expect(res.body.data.status).toBe('PUBLISHED')
  })

  // Journey 11: The published event appears in public discovery
  it('Journey 11: The published event appears in public discovery', async () => {
    const res = await request(app).get('/api/events?city=Goa')
    expect(res.status).toBe(200)
    expect(res.body.data.items.some((e: any) => e.id === draftEventId)).toBe(true)
  })

  // Journey 12: The organizer creates multiple ticket types
  it('Journey 12: The organizer created multiple ticket types (verified in details)', async () => {
    const res = await request(app).get(`/api/events/${draftEventId}`)
    expect(res.status).toBe(200)
    expect(res.body.data.ticketTypes.length).toBe(2)
    expect(res.body.data.ticketTypes.map((t: any) => t.name)).toContain('General Pass')
    expect(res.body.data.ticketTypes.map((t: any) => t.name)).toContain('VIP Beachfront Table')
  })

  // Journey 13: Invalid ticket quantities are rejected
  it('Journey 13: Invalid ticket quantities are rejected', async () => {
    const event = await prisma.event.findUnique({
      where: { id: draftEventId },
      include: { ticketTypes: true }
    })
    const generalPass = event!.ticketTypes.find(t => t.name === 'General Pass')!

    // Quantity exceeding maxPerOrder (max is 4, trying 15)
    const res = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        eventId: draftEventId,
        items: [{ ticketTypeId: generalPass.id, quantity: 15 }],
        attendee: { firstName: 'A', lastName: 'B', email: 'test@example.com' }
      })

    expect(res.status).toBe(400)
    expect(res.body.error.code).toBe('QUANTITY_EXCEEDS_MAX')
  })

  // Journey 14: Concurrent bookings cannot oversell inventory
  it('Journey 14: Concurrent bookings cannot oversell inventory', async () => {
    // Create a special ticket type with strictly 1 seat capacity
    const limitedTicket = await prisma.ticketType.create({
      data: {
        eventId: draftEventId,
        name: 'Ultra Rare Collector Pass',
        price: 100,
        capacity: 1,
        soldCount: 0,
        minPerOrder: 1,
        maxPerOrder: 1
      }
    })

    // Simulate 2 simultaneous purchase requests for the only available ticket
    const [res1, res2] = await Promise.all([
      request(app)
        .post('/api/orders')
        .send({
          eventId: draftEventId,
          items: [{ ticketTypeId: limitedTicket.id, quantity: 1 }],
          attendee: { firstName: 'Buyer', lastName: 'One', email: 'buyer1@test.com' }
        }),
      request(app)
        .post('/api/orders')
        .send({
          eventId: draftEventId,
          items: [{ ticketTypeId: limitedTicket.id, quantity: 1 }],
          attendee: { firstName: 'Buyer', lastName: 'Two', email: 'buyer2@test.com' }
        })
    ])

    // Exactly one must succeed and one must fail with INSUFFICIENT_INVENTORY
    const statuses = [res1.status, res2.status]
    expect(statuses).toContain(201)
    expect(statuses).toContain(400)

    const failedRes = res1.status === 400 ? res1 : res2
    expect(failedRes.body.error.code).toBe('INSUFFICIENT_INVENTORY')

    // Verify DB count is strictly 1 (not oversold)
    const checkTicket = await prisma.ticketType.findUnique({ where: { id: limitedTicket.id } })
    expect(checkTicket!.soldCount).toBe(1)
  })

  // Journey 15: A user cannot access another user's booking
  it('Journey 15: A user cannot access another user\'s booking', async () => {
    // attendeeUser booked createdBooking. secondUser tries to view it.
    const res = await request(app)
      .get(`/api/orders/${createdBooking.id}`)
      .set('Authorization', `Bearer ${secondUserToken}`)

    expect(res.status).toBe(403)
    expect(res.body.error.code).toBe('FORBIDDEN')
  })

  // Journey 16: An organizer cannot edit another organizer's event
  it('Journey 16: An organizer cannot edit another organizer\'s event', async () => {
    // otherOrganizer tries to edit draftEventId (owned by organizerUser)
    const res = await request(app)
      .put(`/api/events/${draftEventId}`)
      .set('Authorization', `Bearer ${otherOrganizerToken}`)
      .send({ title: 'Hacked Title' })

    expect(res.status).toBe(403)
    expect(res.body.error.code).toBe('FORBIDDEN')
  })

  // Journey 17: Paid tickets remain unconfirmed until payment verification
  it('Journey 17: Paid tickets remain unconfirmed until payment verification', async () => {
    const event = await prisma.event.findUnique({
      where: { id: draftEventId },
      include: { ticketTypes: true }
    })
    const paidTicket = event!.ticketTypes.find(t => t.price === 499)!

    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        eventId: draftEventId,
        items: [{ ticketTypeId: paidTicket.id, quantity: 1 }],
        attendee: { firstName: 'Paid', lastName: 'Buyer', email: attendeeUser.email }
      })

    expect(orderRes.status).toBe(201)
    expect(orderRes.body.data.status).toBe('PENDING')
    expect(orderRes.body.data.payment.status).toBe('PENDING')

    // Confirm via payment verification
    const verifyRes = await request(app)
      .post('/api/orders/verify-payment')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        orderId: orderRes.body.data.id,
        razorpayPaymentId: 'pay_test_verified_123'
      })

    expect(verifyRes.status).toBe(200)
    expect(verifyRes.body.data.status).toBe('COMPLETED')
    expect(verifyRes.body.data.payment.status).toBe('PAID')
  })

  // Journey 18: A discount code is validated and applied correctly
  it('Journey 18: A discount code is validated and applied correctly', async () => {
    // SUNBURN20 gives 20% discount on event 1
    const event1 = await prisma.event.findFirst({
      where: { slug: 'sunburn-arena-mumbai-2026' },
      include: { ticketTypes: true }
    })
    const gaTicket = event1!.ticketTypes.find(t => t.price === 1499)!

    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        eventId: event1!.id,
        promoCode: 'SUNBURN20',
        items: [{ ticketTypeId: gaTicket.id, quantity: 1 }],
        attendee: { firstName: 'Promo', lastName: 'Tester', email: attendeeUser.email }
      })

    expect(orderRes.status).toBe(201)
    // 20% of 1499 is 299.8
    expect(orderRes.body.data.discountAmount).toBe(299.8)
  })

  // Journey 19: Cancellation follows the configured rules
  it('Journey 19: Cancellation follows the configured rules', async () => {
    // Book a future event ticket
    const orderRes = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${attendeeToken}`)
      .send({
        eventId: testEvent.id,
        items: [{ ticketTypeId: freeTicketType.id, quantity: 1 }],
        attendee: { firstName: 'Cancel', lastName: 'Me', email: attendeeUser.email }
      })

    expect(orderRes.status).toBe(201)
    const orderId = orderRes.body.data.id

    // Cancel order
    const cancelRes = await request(app)
      .post(`/api/orders/${orderId}/cancel`)
      .set('Authorization', `Bearer ${attendeeToken}`)

    expect(cancelRes.status).toBe(200)

    // Verify order is now CANCELLED
    const checkOrder = await prisma.order.findUnique({
      where: { id: orderId },
      include: { tickets: true }
    })
    expect(checkOrder!.status).toBe('CANCELLED')
    expect(checkOrder!.tickets[0].status).toBe('CANCELLED')
  })

  // Journey 20: An administrator can moderate events but ordinary users cannot access administrative functions
  it('Journey 20: An administrator can moderate events but ordinary users cannot access administrative functions', async () => {
    // Ordinary attendee trying to access admin stats -> 403 Forbidden
    const forbiddenRes = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${attendeeToken}`)
    expect(forbiddenRes.status).toBe(403)
    expect(forbiddenRes.body.error.code).toBe('FORBIDDEN')

    // Admin accessing admin stats -> 200 OK
    const adminRes = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${adminToken}`)
    expect(adminRes.status).toBe(200)
    expect(adminRes.body.data.totalUsers).toBeGreaterThan(0)

    // Admin moderating event (featuring event)
    const modRes = await request(app)
      .patch(`/api/admin/events/${draftEventId}/moderate`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ isFeatured: true })

    expect(modRes.status).toBe(200)
    expect(modRes.body.data.isFeatured).toBe(true)
  })
})
