import { prisma } from '../prisma'
import { AppError } from '../middleware/error'
import { CreatePromoCodeInput, CreateOrganizerProfileInput, OrderStatus, TicketStatus } from '@venuvia/shared'

export class OrganizerService {
  static async getOrganizerForUser(userId: string) {
    const member = await prisma.organizerMember.findFirst({
      where: { userId },
      include: { organizer: true }
    })
    return member?.organizer || null
  }

  static async getDashboardStats(organizerId: string) {
    // 1. Fetch all events belonging to organizer
    const events = await prisma.event.findMany({
      where: { organizerId },
      include: {
        ticketTypes: true,
        orders: {
          where: { status: OrderStatus.COMPLETED },
          include: { items: true }
        },
        tickets: true
      }
    })

    const activeEventsCount = events.filter(e => e.status === 'PUBLISHED').length
    let totalRevenue = 0
    let totalOrders = 0
    let totalTicketsSold = 0
    let checkedInTickets = 0
    let totalValidTickets = 0

    const recentOrders: any[] = []
    const salesTimelineMap = new Map<string, { revenue: number; tickets: number }>()

    // Initialize past 14 days in timeline
    for (let i = 13; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dateKey = d.toISOString().split('T')[0]
      salesTimelineMap.set(dateKey, { revenue: 0, tickets: 0 })
    }

    for (const event of events) {
      for (const order of event.orders) {
        totalRevenue += order.totalAmount
        totalOrders++

        const dateKey = order.createdAt.toISOString().split('T')[0]
        if (salesTimelineMap.has(dateKey)) {
          const current = salesTimelineMap.get(dateKey)!
          const orderTickets = order.items.reduce((sum, item) => sum + item.quantity, 0)
          salesTimelineMap.set(dateKey, {
            revenue: current.revenue + order.totalAmount,
            tickets: current.tickets + orderTickets
          })
        }

        recentOrders.push({
          id: order.id,
          orderNumber: order.orderNumber,
          eventTitle: event.title,
          customerName: `${order.attendeeFirstName} ${order.attendeeLastName}`,
          amount: order.totalAmount,
          date: order.createdAt.toISOString(),
          status: order.status
        })
      }

      for (const ticket of event.tickets) {
        if (ticket.status !== TicketStatus.CANCELLED) {
          totalTicketsSold++
          totalValidTickets++
          if (ticket.status === TicketStatus.CHECKED_IN) {
            checkedInTickets++
          }
        }
      }
    }

    // Sort recent orders descending
    recentOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    const checkInRate = totalValidTickets > 0 ? Math.round((checkedInTickets / totalValidTickets) * 100) : 0

    const salesTimeline = Array.from(salesTimelineMap.entries()).map(([date, data]) => ({
      date,
      revenue: data.revenue,
      tickets: data.tickets
    }))

    return {
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalTicketsSold,
      totalOrders,
      activeEventsCount,
      checkInRate,
      recentOrders: recentOrders.slice(0, 10),
      salesTimeline
    }
  }

  static async getOrganizerEvents(organizerId: string) {
    const events = await prisma.event.findMany({
      where: { organizerId },
      include: {
        ticketTypes: true,
        _count: {
          select: {
            orders: { where: { status: OrderStatus.COMPLETED } },
            tickets: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return events.map(e => {
      const totalCapacity = e.ticketTypes.reduce((sum, t) => sum + t.capacity, 0)
      const totalSold = e.ticketTypes.reduce((sum, t) => sum + t.soldCount, 0)
      const revenue = e.ticketTypes.reduce((sum, t) => sum + (t.soldCount * t.price), 0)

      return {
        id: e.id,
        title: e.title,
        slug: e.slug,
        status: e.status,
        city: e.city,
        startAt: e.startAt.toISOString(),
        coverImage: e.coverImage,
        totalCapacity,
        totalSold,
        revenue,
        ordersCount: e._count.orders
      }
    })
  }

  static async getEventAttendees(eventId: string, organizerId: string, search?: string, status?: string) {
    // Verify event belongs to organizer
    const event = await prisma.event.findFirst({
      where: { id: eventId, organizerId }
    })

    if (!event) {
      throw new AppError('Event not found or access denied', 404, 'EVENT_NOT_FOUND')
    }

    const where: any = { eventId }

    if (status) {
      where.status = status
    }

    if (search && search.trim()) {
      const q = search.trim()
      where.OR = [
        { attendeeName: { contains: q } },
        { attendeeEmail: { contains: q } },
        { ticketNumber: { contains: q } }
      ]
    }

    const tickets = await prisma.ticket.findMany({
      where,
      include: {
        ticketType: true,
        order: true,
        seat: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return tickets.map(t => ({
      id: t.id,
      ticketNumber: t.ticketNumber,
      orderNumber: t.order.orderNumber,
      attendeeName: t.attendeeName,
      attendeeEmail: t.attendeeEmail,
      ticketTypeName: t.ticketType.name,
      seatLabel: t.seat ? `${t.seat.row}-${t.seat.seatNumber}` : null,
      status: t.status,
      checkedInAt: t.checkedInAt ? t.checkedInAt.toISOString() : null,
      purchasedAt: t.order.createdAt.toISOString()
    }))
  }

  static async createPromoCode(organizerId: string, input: CreatePromoCodeInput) {
    const existing = await prisma.promoCode.findUnique({
      where: {
        organizerId_code: {
          organizerId,
          code: input.code.toUpperCase()
        }
      }
    })

    if (existing) {
      throw new AppError(`Promo code "${input.code}" already exists for your organization`, 409, 'PROMO_EXISTS')
    }

    return prisma.promoCode.create({
      data: {
        organizerId,
        eventId: input.eventId,
        code: input.code.toUpperCase(),
        discountType: input.discountType,
        discountValue: input.discountValue,
        maxUses: input.maxUses,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
        isActive: true
      }
    })
  }

  static async getPromoCodes(organizerId: string) {
    return prisma.promoCode.findMany({
      where: { organizerId },
      include: {
        event: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }

  static async updateProfile(organizerId: string, input: CreateOrganizerProfileInput) {
    return prisma.organizerProfile.update({
      where: { id: organizerId },
      data: {
        name: input.name,
        description: input.description,
        logoUrl: input.logoUrl,
        bannerUrl: input.bannerUrl,
        website: input.website,
        supportEmail: input.supportEmail,
        supportPhone: input.supportPhone
      }
    })
  }
}
