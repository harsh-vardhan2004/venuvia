import { prisma } from '../prisma'
import { config } from '../config'
import { eventBus } from '../eventBus'
import QRCode from 'qrcode'
import crypto from 'crypto'
import {
  CreateOrderInput,
  OrderStatus,
  TicketStatus,
  DiscountType,
  PLATFORM_FEE_PERCENTAGE,
  GST_PERCENTAGE,
  SystemEventTopic
} from '@venuvia/shared'

export class BookingService {
  static async createOrder(userId: string | undefined, input: CreateOrderInput) {
    const { eventId, items, attendee, promoCode, idempotencyKey } = input

    // 1. Idempotency Check
    if (idempotencyKey) {
      const existing = await prisma.order.findUnique({
        where: { idempotencyKey },
        include: { items: true, tickets: true }
      })
      if (existing) {
        return this.formatOrderResponse(existing)
      }
    }

    // 2. Fetch event and ticket types from Event Service
    let eventData: any
    try {
      const res = await fetch(`${config.eventServiceUrl}/events/${eventId}`)
      if (!res.ok) {
        throw new Error('Event not found or unavailable')
      }
      const json: any = await res.json()
      eventData = json.data
    } catch (err: any) {
      const error: any = new Error(err.message || 'Unable to connect to Event Service')
      error.statusCode = 404
      throw error
    }

    const attendeeFullName = `${attendee.firstName} ${attendee.lastName}`.trim()

    // 3. Validate ticket quantities and calculate subtotal
    const ticketTypesMap = new Map<string, any>(
      (eventData.ticketTypes || []).map((t: any) => [t.id, t])
    )

    let subtotal = 0
    const validatedItems: any[] = []

    for (const item of items) {
      const ticketType = ticketTypesMap.get(item.ticketTypeId)
      if (!ticketType) {
        const error: any = new Error(`Ticket type ${item.ticketTypeId} not found`)
        error.statusCode = 400
        throw error
      }

      if (item.quantity <= 0) {
        const error: any = new Error('Invalid ticket quantity')
        error.statusCode = 400
        throw error
      }

      if (ticketType.soldCount + item.quantity > ticketType.capacity) {
        const error: any = new Error(`Insufficient tickets for ${ticketType.name}. Only ${ticketType.capacity - ticketType.soldCount} left.`)
        error.statusCode = 400
        error.code = 'INSUFFICIENT_INVENTORY'
        throw error
      }

      const itemSubtotal = ticketType.price * item.quantity
      subtotal += itemSubtotal

      validatedItems.push({
        ticketTypeId: ticketType.id,
        ticketTypeName: ticketType.name,
        unitPrice: ticketType.price,
        quantity: item.quantity,
        subtotal: itemSubtotal
      })
    }

    // 4. Promo Code Validation
    let discountAmount = 0
    let appliedPromoId: string | undefined

    if (promoCode) {
      const promo = await prisma.promoCode.findUnique({
        where: {
          eventId_code: {
            eventId,
            code: promoCode.toUpperCase().trim()
          }
        }
      })

      if (promo && promo.isActive && promo.usedCount < promo.maxUses) {
        appliedPromoId = promo.id
        if (promo.discountType === DiscountType.PERCENTAGE) {
          discountAmount = Math.round((subtotal * promo.discountValue) / 100)
        } else {
          discountAmount = Math.min(subtotal, promo.discountValue)
        }
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - discountAmount)
    const platformFee = discountedSubtotal > 0 ? Math.round(discountedSubtotal * PLATFORM_FEE_PERCENTAGE) : 0
    const taxes = discountedSubtotal > 0 ? Math.round((discountedSubtotal + platformFee) * GST_PERCENTAGE) : 0
    const totalAmount = discountedSubtotal + platformFee + taxes

    const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
    const isFreeOrder = totalAmount === 0
    const initialStatus = isFreeOrder ? OrderStatus.COMPLETED : OrderStatus.PENDING

    // 5. Deduct inventory in Event Service
    try {
      const deductRes = await fetch(`${config.eventServiceUrl}/events/internal/${eventId}/deduct-inventory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({ ticketTypeId: i.ticketTypeId, quantity: i.quantity }))
        })
      })
      if (!deductRes.ok) {
        const deductErr: any = await deductRes.json()
        throw new Error(deductErr.error?.message || 'Inventory reservation failed')
      }
    } catch (err: any) {
      const error: any = new Error(err.message || 'Inventory deduction failed')
      error.statusCode = 400
      throw error
    }

    // 6. Generate tickets with QR Codes
    const ticketsData: any[] = []
    for (const item of validatedItems) {
      for (let i = 0; i < item.quantity; i++) {
        const ticketNumber = `TKT-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`
        let qrCodeData = ''
        try {
          qrCodeData = await QRCode.toDataURL(ticketNumber, { margin: 1, width: 220 })
        } catch {}

        ticketsData.push({
          ticketNumber,
          eventId,
          ticketTypeId: item.ticketTypeId,
          attendeeName: attendeeFullName,
          attendeeEmail: attendee.email,
          status: TicketStatus.VALID,
          qrCodeData
        })
      }
    }

    // 7. Persist Order in database
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: userId || null,
        eventId,
        status: initialStatus,
        subtotal,
        discountAmount,
        platformFee,
        taxes,
        totalAmount,
        attendeeName: attendeeFullName,
        attendeeEmail: attendee.email,
        attendeePhone: attendee.phone,
        promoCodeId: appliedPromoId,
        idempotencyKey,
        items: {
          create: validatedItems
        },
        tickets: {
          create: ticketsData
        }
      },
      include: {
        items: true,
        tickets: true
      }
    })

    // 8. If completed, publish event to EventBus
    if (order.status === OrderStatus.COMPLETED) {
      await eventBus.publish(SystemEventTopic.ORDER_COMPLETED, {
        orderId: order.id,
        orderNumber: order.orderNumber,
        eventId: order.eventId,
        userId: order.userId || undefined,
        attendeeName: order.attendeeName,
        attendeeEmail: order.attendeeEmail,
        totalAmount: order.totalAmount,
        ticketCount: order.tickets.length,
        tickets: order.tickets.map(t => ({
          ticketNumber: t.ticketNumber,
          ticketTypeName: 'General Pass'
        })),
        timestamp: new Date().toISOString()
      })
    }

    return this.formatOrderResponse(order, eventData)
  }

  static async verifyPayment(orderId: string, paymentId?: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true, tickets: true }
    })

    if (!order) {
      const error: any = new Error('Order not found')
      error.statusCode = 404
      throw error
    }

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { status: OrderStatus.COMPLETED },
      include: { items: true, tickets: true }
    })

    await eventBus.publish(SystemEventTopic.ORDER_COMPLETED, {
      orderId: updated.id,
      orderNumber: updated.orderNumber,
      eventId: updated.eventId,
      userId: updated.userId || undefined,
      attendeeName: updated.attendeeName,
      attendeeEmail: updated.attendeeEmail,
      totalAmount: updated.totalAmount,
      ticketCount: updated.tickets.length,
      tickets: updated.tickets.map(t => ({
        ticketNumber: t.ticketNumber,
        ticketTypeName: 'Ticket'
      })),
      timestamp: new Date().toISOString()
    })

    return this.formatOrderResponse(updated)
  }

  static async applyPromo(eventId: string, code: string) {
    const promo = await prisma.promoCode.findUnique({
      where: {
        eventId_code: {
          eventId,
          code: code.toUpperCase().trim()
        }
      }
    })

    if (!promo || !promo.isActive) {
      const error: any = new Error('Invalid promo code')
      error.statusCode = 404
      throw error
    }

    if (promo.usedCount >= promo.maxUses) {
      const error: any = new Error('Promo code usage limit has been reached')
      error.statusCode = 400
      throw error
    }

    return promo
  }

  static async getMyOrders(userId: string) {
    const orders = await prisma.order.findMany({
      where: { userId },
      include: { items: true, tickets: true },
      orderBy: { createdAt: 'desc' }
    })
    return orders.map(o => this.formatOrderResponse(o))
  }

  static async getOrderById(id: string, userId?: string) {
    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: true, tickets: true }
    })

    if (!order) {
      const error: any = new Error('Order not found')
      error.statusCode = 404
      throw error
    }

    if (userId && order.userId && order.userId !== userId) {
      const error: any = new Error('Unauthorized to view this order')
      error.statusCode = 403
      throw error
    }

    return this.formatOrderResponse(order)
  }

  static async cancelOrder(id: string, userId: string) {
    const order = await prisma.order.findUnique({
      where: { id },
      include: { tickets: true }
    })

    if (!order) {
      const error: any = new Error('Order not found')
      error.statusCode = 404
      throw error
    }

    if (order.userId && order.userId !== userId) {
      const error: any = new Error('Unauthorized to cancel this order')
      error.statusCode = 403
      throw error
    }

    await prisma.$transaction([
      prisma.order.update({
        where: { id },
        data: { status: OrderStatus.CANCELLED }
      }),
      prisma.ticket.updateMany({
        where: { orderId: id },
        data: { status: TicketStatus.CANCELLED }
      })
    ])

    return { success: true, message: 'Order and tickets cancelled' }
  }

  static async getMyTickets(userId: string) {
    const tickets = await prisma.ticket.findMany({
      where: {
        order: { userId }
      },
      include: { order: true },
      orderBy: { createdAt: 'desc' }
    })

    return tickets.map(t => ({
      id: t.id,
      ticketNumber: t.ticketNumber,
      orderId: t.orderId,
      orderNumber: t.order.orderNumber,
      eventId: t.eventId,
      eventTitle: 'Event Admission',
      ticketTypeId: t.ticketTypeId,
      ticketTypeName: 'Pass',
      attendeeName: t.attendeeName,
      attendeeEmail: t.attendeeEmail,
      status: t.status,
      qrCodeImage: t.qrCodeData,
      createdAt: t.createdAt.toISOString()
    }))
  }

  static async checkInTicket(ticketNumber: string, _eventId?: string) {
    const ticket = await prisma.ticket.findUnique({
      where: { ticketNumber }
    })

    if (!ticket) {
      const error: any = new Error('Ticket not found')
      error.statusCode = 404
      error.code = 'TICKET_NOT_FOUND'
      throw error
    }

    if (ticket.status === TicketStatus.CANCELLED) {
      const error: any = new Error('Ticket has been cancelled and cannot be used')
      error.statusCode = 400
      error.code = 'TICKET_CANCELLED'
      throw error
    }

    if (ticket.status === TicketStatus.CHECKED_IN) {
      const error: any = new Error(`Ticket already checked in at ${ticket.checkedInAt?.toISOString()}`)
      error.statusCode = 409
      error.code = 'ALREADY_CHECKED_IN'
      throw error
    }

    const updated = await prisma.ticket.update({
      where: { ticketNumber },
      data: {
        status: TicketStatus.CHECKED_IN,
        checkedInAt: new Date()
      }
    })

    await eventBus.publish(SystemEventTopic.TICKET_CHECKED_IN, {
      ticketNumber: updated.ticketNumber,
      orderId: updated.orderId,
      eventId: updated.eventId,
      checkedInAt: updated.checkedInAt?.toISOString() || new Date().toISOString()
    })

    return {
      success: true,
      data: {
        ticketNumber: updated.ticketNumber,
        attendeeName: updated.attendeeName,
        checkedInAt: updated.checkedInAt
      }
    }
  }

  static async getOrdersStats(organizerId?: string) {
    const orders = await prisma.order.findMany({
      where: { status: OrderStatus.COMPLETED },
      include: { tickets: true }
    })

    const totalOrders = orders.length
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
    const totalTicketsSold = orders.reduce((sum, o) => sum + o.tickets.length, 0)

    return {
      totalOrders,
      totalRevenue,
      totalTicketsSold
    }
  }

  static async getEventAttendees(eventId: string) {
    const tickets = await prisma.ticket.findMany({
      where: { eventId },
      include: { order: true },
      orderBy: { createdAt: 'desc' }
    })

    return tickets.map(t => ({
      id: t.id,
      ticketNumber: t.ticketNumber,
      attendeeName: t.attendeeName,
      attendeeEmail: t.attendeeEmail,
      ticketTypeName: 'Pass',
      status: t.status,
      orderNumber: t.order.orderNumber,
      checkedInAt: t.checkedInAt?.toISOString(),
      createdAt: t.createdAt.toISOString()
    }))
  }

  private static formatOrderResponse(order: any, eventData?: any) {
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      userId: order.userId,
      eventId: order.eventId,
      eventTitle: eventData?.title || 'Event Booking',
      eventSlug: eventData?.slug || 'event',
      status: order.status,
      subtotal: order.subtotal,
      discountAmount: order.discountAmount,
      platformFee: order.platformFee,
      taxes: order.taxes,
      totalAmount: order.totalAmount,
      attendeeName: order.attendeeName,
      attendeeEmail: order.attendeeEmail,
      attendeePhone: order.attendeePhone,
      items: order.items || [],
      tickets: (order.tickets || []).map((t: any) => ({
        id: t.id,
        ticketNumber: t.ticketNumber,
        ticketTypeId: t.ticketTypeId,
        attendeeName: t.attendeeName,
        attendeeEmail: t.attendeeEmail,
        status: t.status,
        qrCodeImage: t.qrCodeData
      })),
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt?.toISOString()
    }
  }
}
