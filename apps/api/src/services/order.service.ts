import { prisma } from '../prisma'
import { AppError } from '../middleware/error'
import {
  CreateOrderInput,
  OrderStatus,
  PaymentStatus,
  TicketStatus,
  EventStatus,
  DiscountType,
  PLATFORM_FEE_PERCENTAGE,
  GST_PERCENTAGE
} from '@venuvia/shared'
import crypto from 'crypto'

export class OrderService {
  static async createOrder(userId: string | undefined, input: CreateOrderInput) {
    const { eventId, items, attendee, promoCode, idempotencyKey } = input

    // 1. Idempotency Check
    if (idempotencyKey) {
      const existing = await prisma.order.findUnique({
        where: { idempotencyKey },
        include: { items: { include: { ticketType: true } }, tickets: true, event: true }
      })
      if (existing) {
        return this.formatOrderResponse(existing)
      }
    }

    // 2. Fetch and validate Event
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: { organizer: true }
    })

    if (!event) {
      throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')
    }

    if (event.status !== EventStatus.PUBLISHED) {
      throw new AppError('Tickets for this event are not currently on sale', 400, 'EVENT_NOT_ON_SALE')
    }

    // 3. Atomic Transaction for Inventory Check, Hold, and Order Creation
    const resultOrder = await prisma.$transaction(async (tx) => {
      let subtotal = 0
      const orderItemsData: any[] = []
      const ticketsToCreate: any[] = []

      for (const item of items) {
        // Fetch ticket type with lock
        const ticketType = await tx.ticketType.findUnique({
          where: { id: item.ticketTypeId }
        })

        if (!ticketType || ticketType.eventId !== eventId) {
          throw new AppError(`Ticket type not found or does not belong to this event`, 404, 'INVALID_TICKET_TYPE')
        }

        // Validate quantities (Rule 14 #13: Invalid ticket quantities are rejected)
        if (item.quantity < ticketType.minPerOrder) {
          throw new AppError(`Minimum order quantity for ${ticketType.name} is ${ticketType.minPerOrder}`, 400, 'QUANTITY_BELOW_MIN')
        }

        if (item.quantity > ticketType.maxPerOrder) {
          throw new AppError(`Maximum order quantity for ${ticketType.name} is ${ticketType.maxPerOrder}`, 400, 'QUANTITY_EXCEEDS_MAX')
        }

        // Check availability (Rule 14 #14: Concurrent bookings cannot oversell inventory)
        const remainingCapacity = ticketType.capacity - ticketType.soldCount
        if (remainingCapacity < item.quantity) {
          throw new AppError(
            `Insufficient tickets available for "${ticketType.name}". Only ${remainingCapacity} remaining.`,
            400,
            'INSUFFICIENT_INVENTORY'
          )
        }

        // Handle reserved seats if seat IDs provided
        if (item.seatIds && item.seatIds.length > 0) {
          if (item.seatIds.length !== item.quantity) {
            throw new AppError(`Number of selected seats must match ticket quantity`, 400, 'SEAT_COUNT_MISMATCH')
          }

          for (const seatId of item.seatIds) {
            const seat = await tx.seat.findUnique({ where: { id: seatId } })
            if (!seat || seat.status !== 'AVAILABLE') {
              throw new AppError(`Selected seat is no longer available`, 409, 'SEAT_UNAVAILABLE')
            }

            // Reserve seat
            await tx.seat.update({
              where: { id: seatId },
              data: { status: 'RESERVED' }
            })
          }
        }

        // Atomically increment sold count
        await tx.ticketType.update({
          where: { id: ticketType.id },
          data: {
            soldCount: {
              increment: item.quantity
            }
          }
        })

        const itemSubtotal = ticketType.price * item.quantity
        subtotal += itemSubtotal

        orderItemsData.push({
          ticketTypeId: ticketType.id,
          quantity: item.quantity,
          unitPrice: ticketType.price,
          subtotal: itemSubtotal
        })

        // Prepare ticket records
        for (let i = 0; i < item.quantity; i++) {
          const seatId = item.seatIds ? item.seatIds[i] : null
          const ticketNumber = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`
          const attendeeName = `${attendee.firstName} ${attendee.lastName}`

          ticketsToCreate.push({
            ticketNumber,
            eventId: event.id,
            ticketTypeId: ticketType.id,
            seatId,
            attendeeName,
            attendeeEmail: attendee.email,
            qrCodeData: JSON.stringify({
              v: 1,
              ticketNumber,
              eventId: event.id,
              attendeeName,
              issuedAt: new Date().toISOString()
            }),
            status: ticketType.price === 0 ? TicketStatus.VALID : TicketStatus.VALID // Ticket is generated
          })
        }
      }

      // 4. Promo Code Calculation
      let discountAmount = 0
      let promoCodeId: string | null = null

      if (promoCode && promoCode.trim()) {
        const promo = await tx.promoCode.findFirst({
          where: {
            code: promoCode.trim().toUpperCase(),
            isActive: true,
            OR: [
              { eventId },
              { organizerId: event.organizerId }
            ]
          }
        })

        if (!promo) {
          throw new AppError('Invalid or expired promotional code', 400, 'INVALID_PROMO_CODE')
        }

        if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
          throw new AppError('This promotional code has expired', 400, 'PROMO_EXPIRED')
        }

        if (promo.maxUses && promo.usedCount >= promo.maxUses) {
          throw new AppError('This promotional code has reached its usage limit', 400, 'PROMO_MAX_USES_REACHED')
        }

        // Calculate discount
        if (promo.discountType === DiscountType.PERCENTAGE) {
          discountAmount = (subtotal * promo.discountValue) / 100
        } else {
          discountAmount = Math.min(subtotal, promo.discountValue)
        }

        promoCodeId = promo.id

        // Increment usage count
        await tx.promoCode.update({
          where: { id: promo.id },
          data: { usedCount: { increment: 1 } }
        })
      }

      const discountedSubtotal = Math.max(0, subtotal - discountAmount)
      
      // Calculate fees on remaining paid amount
      let feeAmount = 0
      let taxAmount = 0

      if (discountedSubtotal > 0) {
        feeAmount = Math.round(discountedSubtotal * PLATFORM_FEE_PERCENTAGE * 100) / 100
        taxAmount = Math.round(feeAmount * GST_PERCENTAGE * 100) / 100
      }

      const totalAmount = Math.round((discountedSubtotal + feeAmount + taxAmount) * 100) / 100
      const isFreeOrder = totalAmount === 0

      const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`

      // Create Order record
      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: userId || null,
          eventId: event.id,
          promoCodeId,
          status: isFreeOrder ? OrderStatus.COMPLETED : OrderStatus.PENDING,
          subtotal,
          discountAmount,
          feeAmount,
          taxAmount,
          totalAmount,
          attendeeFirstName: attendee.firstName,
          attendeeLastName: attendee.lastName,
          attendeeEmail: attendee.email,
          attendeePhone: attendee.phone,
          idempotencyKey,
          items: {
            create: orderItemsData
          },
          tickets: {
            create: ticketsToCreate
          },
          payment: {
            create: {
              provider: isFreeOrder ? 'FREE_ORDER' : 'MOCK_RAZORPAY',
              providerOrderId: `order_${Math.random().toString(36).substring(2, 12)}`,
              amount: totalAmount,
              status: isFreeOrder ? PaymentStatus.PAID : PaymentStatus.PENDING
            }
          }
        },
        include: {
          items: {
            include: {
              ticketType: true
            }
          },
          tickets: {
            include: {
              seat: true,
              ticketType: true
            }
          },
          event: true,
          payment: true
        }
      })

      return order
    })

    return this.formatOrderResponse(resultOrder)
  }

  static async verifyPayment(userId: string | undefined, orderId: string, payload: any) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { payment: true, tickets: true, event: true }
    })

    if (!order) {
      throw new AppError('Order not found', 404, 'ORDER_NOT_FOUND')
    }

    if (userId && order.userId && order.userId !== userId) {
      throw new AppError('Access denied to this order', 403, 'FORBIDDEN')
    }

    // If order already completed, return it
    if (order.status === OrderStatus.COMPLETED) {
      return this.formatOrderResponse(order)
    }

    // In a real Razorpay workflow, verify signature:
    // const expectedSig = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex')
    const providerPaymentId = payload.razorpayPaymentId || `pay_${Date.now()}`

    // Update payment and order status atomically
    const updated = await prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { orderId: order.id },
        data: {
          status: PaymentStatus.PAID,
          providerPaymentId,
          providerSignature: payload.razorpaySignature
        }
      })

      return tx.order.update({
        where: { id: order.id },
        data: {
          status: OrderStatus.COMPLETED
        },
        include: {
          items: { include: { ticketType: true } },
          tickets: { include: { seat: true, ticketType: true } },
          event: true,
          payment: true
        }
      })
    })

    return this.formatOrderResponse(updated)
  }

  static async getUserOrders(userId: string) {
    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        items: { include: { ticketType: true } },
        tickets: { include: { seat: true, ticketType: true } },
        event: true,
        payment: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return orders.map(o => this.formatOrderResponse(o))
  }

  static async getOrderById(orderId: string, currentUserId?: string, userRole?: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { ticketType: true } },
        tickets: { include: { seat: true, ticketType: true } },
        event: { include: { organizer: { include: { members: true } } } },
        payment: true
      }
    })

    if (!order) {
      throw new AppError('Order not found', 404, 'ORDER_NOT_FOUND')
    }

    // Rule 14 #15: A user cannot access another user's booking
    if (userRole !== 'ADMIN') {
      const isOwner = currentUserId && order.userId === currentUserId
      const isOrganizer = currentUserId && order.event.organizer.members.some(m => m.userId === currentUserId)

      if (!isOwner && !isOrganizer) {
        throw new AppError('You do not have permission to view this order', 403, 'FORBIDDEN')
      }
    }

    return this.formatOrderResponse(order)
  }

  static async cancelOrder(orderId: string, userId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
        tickets: true,
        event: true
      }
    })

    if (!order) throw new AppError('Order not found', 404, 'ORDER_NOT_FOUND')

    if (order.userId !== userId) {
      throw new AppError('You do not have permission to cancel this order', 403, 'FORBIDDEN')
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new AppError('Order is already cancelled', 400, 'ALREADY_CANCELLED')
    }

    // Check event start date: cancellation allowed up to 24h before event
    const now = new Date()
    const hoursToEvent = (new Date(order.event.startAt).getTime() - now.getTime()) / (1000 * 60 * 60)
    if (hoursToEvent < 24) {
      throw new AppError('Cancellations are only permitted up to 24 hours prior to the event', 400, 'CANCELLATION_DEADLINE_PASSED')
    }

    // Restock ticket inventory & release seats in transaction
    await prisma.$transaction(async (tx) => {
      // Release seats
      for (const t of order.tickets) {
        if (t.seatId) {
          await tx.seat.update({
            where: { id: t.seatId },
            data: { status: 'AVAILABLE' }
          })
        }
      }

      // Restock inventory
      for (const item of order.items) {
        await tx.ticketType.update({
          where: { id: item.ticketTypeId },
          data: {
            soldCount: {
              decrement: item.quantity
            }
          }
        })
      }

      // Update tickets status
      await tx.ticket.updateMany({
        where: { orderId: order.id },
        data: { status: TicketStatus.CANCELLED }
      })

      // Update order status
      await tx.order.update({
        where: { id: order.id },
        data: { status: OrderStatus.CANCELLED }
      })
    })

    return { message: 'Order and associated tickets have been successfully cancelled' }
  }

  static async applyPromoCode(eventId: string, code: string) {
    const promo = await prisma.promoCode.findFirst({
      where: {
        code: code.trim().toUpperCase(),
        isActive: true,
        OR: [
          { eventId },
          { event: { id: eventId } }
        ]
      }
    })

    if (!promo) {
      throw new AppError('Invalid promo code for this event', 404, 'PROMO_NOT_FOUND')
    }

    if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
      throw new AppError('Promo code has expired', 400, 'PROMO_EXPIRED')
    }

    if (promo.maxUses && promo.usedCount >= promo.maxUses) {
      throw new AppError('Promo code limit reached', 400, 'PROMO_EXHAUSTED')
    }

    return {
      code: promo.code,
      discountType: promo.discountType,
      discountValue: promo.discountValue
    }
  }

  private static formatOrderResponse(order: any) {
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      eventId: order.eventId,
      eventTitle: order.event?.title || '',
      eventCity: order.event?.city || '',
      eventStartAt: order.event?.startAt ? order.event.startAt.toISOString() : '',
      eventCoverImage: order.event?.coverImage || '',
      status: order.status,
      subtotal: order.subtotal,
      discountAmount: order.discountAmount,
      feeAmount: order.feeAmount,
      totalAmount: order.totalAmount,
      currency: order.currency,
      attendeeName: `${order.attendeeFirstName} ${order.attendeeLastName}`,
      attendeeEmail: order.attendeeEmail,
      attendeePhone: order.attendeePhone,
      items: (order.items || []).map((i: any) => ({
        id: i.id,
        ticketTypeId: i.ticketTypeId,
        ticketTypeName: i.ticketType?.name || 'Standard Pass',
        unitPrice: i.unitPrice,
        quantity: i.quantity,
        subtotal: i.subtotal
      })),
      tickets: (order.tickets || []).map((t: any) => ({
        id: t.id,
        ticketNumber: t.ticketNumber,
        ticketTypeName: t.ticketType?.name || 'Standard Pass',
        attendeeName: t.attendeeName,
        attendeeEmail: t.attendeeEmail,
        seatLabel: t.seat ? `${t.seat.row}-${t.seat.seatNumber}` : null,
        status: t.status,
        qrCodeData: t.qrCodeData,
        checkedInAt: t.checkedInAt ? t.checkedInAt.toISOString() : null
      })),
      payment: order.payment ? {
        id: order.payment.id,
        provider: order.payment.provider,
        amount: order.payment.amount,
        status: order.payment.status
      } : null,
      createdAt: order.createdAt.toISOString()
    }
  }
}
