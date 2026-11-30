import { prisma } from '../prisma'
import { eventBus } from '../eventBus'
import {
  CreateEventInput,
  UpdateEventInput,
  EventQueryInput,
  EventStatus,
  SystemEventTopic
} from '@venuvia/shared'

export class EventService {
  static async listEvents(query: Partial<EventQueryInput>) {
    const page = Math.max(1, query.page || 1)
    const limit = Math.min(50, Math.max(1, query.limit || 12))
    const skip = (page - 1) * limit

    const where: any = {}

    if (query.status) {
      where.status = query.status
    } else {
      where.status = EventStatus.PUBLISHED
    }

    if (query.organizerId) {
      where.organizerId = query.organizerId
    }

    if (query.city && query.city !== 'All cities') {
      where.city = { equals: query.city }
    }

    if (query.category && query.category !== 'All events') {
      where.category = { equals: query.category }
    }

    if (query.format) {
      where.format = query.format
    }

    if (query.q) {
      where.OR = [
        { title: { contains: query.q } },
        { description: { contains: query.q } },
        { shortDescription: { contains: query.q } }
      ]
    }

    const [total, events] = await Promise.all([
      prisma.event.count({ where }),
      prisma.event.findMany({
        where,
        skip,
        take: limit,
        orderBy: { startAt: 'asc' },
        include: {
          ticketTypes: {
            select: {
              id: true,
              name: true,
              category: true,
              price: true,
              capacity: true,
              soldCount: true
            }
          }
        }
      })
    ])

    const items = events.map((e) => {
      const minPrice = e.ticketTypes.length > 0
        ? Math.min(...e.ticketTypes.map((t) => t.price))
        : 0
      const isSoldOut = e.ticketTypes.length > 0 && e.ticketTypes.every((t) => t.soldCount >= t.capacity)

      return {
        id: e.id,
        title: e.title,
        slug: e.slug,
        shortDescription: e.shortDescription,
        category: e.category,
        format: e.format,
        status: e.status,
        city: e.city,
        venueName: e.venueName,
        startAt: e.startAt.toISOString(),
        endAt: e.endAt.toISOString(),
        coverImage: e.coverImage,
        organizerId: e.organizerId,
        organizerName: 'Organizer',
        minPrice,
        isSoldOut
      }
    })

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  }

  static async getByIdOrSlug(idOrSlug: string) {
    const event = await prisma.event.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }]
      },
      include: {
        ticketTypes: true
      }
    })

    if (!event) {
      const error: any = new Error('Event not found')
      error.statusCode = 404
      error.code = 'EVENT_NOT_FOUND'
      throw error
    }

    const minPrice = event.ticketTypes.length > 0
      ? Math.min(...event.ticketTypes.map((t) => t.price))
      : 0
    const isSoldOut = event.ticketTypes.length > 0 && event.ticketTypes.every((t) => t.soldCount >= t.capacity)

    return {
      ...event,
      startAt: event.startAt.toISOString(),
      endAt: event.endAt.toISOString(),
      minPrice,
      isSoldOut,
      organizerName: 'Verified Organizer',
      organizerSlug: 'organizer'
    }
  }

  static async getCategories() {
    return prisma.category.findMany({
      orderBy: { name: 'asc' }
    })
  }

  static async createEvent(organizerId: string, input: CreateEventInput) {
    const slugBase = input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '')
    const slug = `${slugBase}-${Date.now().toString().slice(-4)}`

    const event = await prisma.event.create({
      data: {
        title: input.title,
        slug,
        shortDescription: input.shortDescription,
        description: input.description,
        category: input.category,
        format: input.format,
        status: input.status || EventStatus.DRAFT,
        city: input.city,
        venueName: input.venueName,
        venueAddress: input.venueAddress,
        onlineUrl: input.onlineUrl,
        startAt: new Date(input.startAt),
        endAt: new Date(input.endAt),
        coverImage: input.coverImage,
        policies: input.policies,
        organizerId,
        ticketTypes: {
          create: input.ticketTypes.map((t) => ({
            name: t.name,
            description: t.description,
            category: t.category,
            price: Number(t.price),
            capacity: Number(t.capacity),
            minPerOrder: Number(t.minPerOrder || 1),
            maxPerOrder: Number(t.maxPerOrder || 10),
            requiresSeating: Boolean(t.requiresSeating)
          }))
        }
      },
      include: {
        ticketTypes: true
      }
    })

    await eventBus.publish(SystemEventTopic.EVENT_CREATED, {
      eventId: event.id,
      title: event.title,
      organizerId,
      status: event.status
    })

    return event
  }

  static async updateEvent(id: string, organizerId: string, input: UpdateEventInput) {
    const existing = await prisma.event.findUnique({ where: { id } })
    if (!existing) {
      const error: any = new Error('Event not found')
      error.statusCode = 404
      throw error
    }

    if (existing.organizerId !== organizerId) {
      const error: any = new Error('Unauthorized to update this event')
      error.statusCode = 403
      throw error
    }

    const data: any = {}
    if (input.title) data.title = input.title
    if (input.description) data.description = input.description
    if (input.shortDescription !== undefined) data.shortDescription = input.shortDescription
    if (input.category) data.category = input.category
    if (input.city) data.city = input.city
    if (input.startAt) data.startAt = new Date(input.startAt)
    if (input.endAt) data.endAt = new Date(input.endAt)
    if (input.coverImage) data.coverImage = input.coverImage

    return prisma.event.update({
      where: { id },
      data,
      include: { ticketTypes: true }
    })
  }

  static async publishEvent(id: string, organizerId: string) {
    const existing = await prisma.event.findUnique({ where: { id } })
    if (!existing) {
      const error: any = new Error('Event not found')
      error.statusCode = 404
      throw error
    }

    if (existing.organizerId !== organizerId) {
      const error: any = new Error('Unauthorized to publish this event')
      error.statusCode = 403
      throw error
    }

    const updated = await prisma.event.update({
      where: { id },
      data: { status: EventStatus.PUBLISHED }
    })

    await eventBus.publish(SystemEventTopic.EVENT_PUBLISHED, {
      eventId: updated.id,
      title: updated.title,
      organizerId,
      startAt: updated.startAt.toISOString()
    })

    return updated
  }

  static async unpublishEvent(id: string, organizerId: string) {
    const existing = await prisma.event.findUnique({ where: { id } })
    if (!existing) {
      const error: any = new Error('Event not found')
      error.statusCode = 404
      throw error
    }

    if (existing.organizerId !== organizerId) {
      const error: any = new Error('Unauthorized to unpublish this event')
      error.statusCode = 403
      throw error
    }

    return prisma.event.update({
      where: { id },
      data: { status: EventStatus.DRAFT }
    })
  }

  static async deductInventory(eventId: string, items: Array<{ ticketTypeId: string; quantity: number }>) {
    return prisma.$transaction(async (tx) => {
      for (const item of items) {
        const ticketType = await tx.ticketType.findUnique({
          where: { id: item.ticketTypeId }
        })

        if (!ticketType) {
          throw new Error(`Ticket type ${item.ticketTypeId} not found`)
        }

        if (ticketType.soldCount + item.quantity > ticketType.capacity) {
          throw new Error(`Insufficient tickets for ${ticketType.name}. Only ${ticketType.capacity - ticketType.soldCount} available.`)
        }

        await tx.ticketType.update({
          where: { id: item.ticketTypeId },
          data: { soldCount: { increment: item.quantity } }
        })
      }
      return { success: true }
    })
  }

  static async getStats() {
    const totalEvents = await prisma.event.count()
    return { totalEvents }
  }
}
