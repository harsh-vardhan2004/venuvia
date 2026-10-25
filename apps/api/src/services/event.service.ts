import { prisma } from '../prisma'
import { AppError } from '../middleware/error'
import { CreateEventInput, UpdateEventInput, EventQueryInput, EventStatus, EventFormat } from '@venuvia/shared'

export class EventService {
  static async listEvents(query: EventQueryInput, currentUserId?: string) {
    const page = Math.max(1, query.page || 1)
    const limit = Math.min(50, Math.max(1, query.limit || 12))
    const skip = (page - 1) * limit

    const where: any = {}

    // Public listing only shows PUBLISHED events by default
    if (query.status) {
      where.status = query.status
    } else {
      where.status = EventStatus.PUBLISHED
    }

    if (query.organizerId) {
      where.organizerId = query.organizerId
    }

    // City filter
    if (query.city && query.city !== 'All cities') {
      where.city = {
        equals: query.city
      }
    }

    // Category filter
    if (query.category && query.category !== 'All events') {
      where.categoryName = {
        equals: query.category
      }
    }

    // Format filter
    if (query.format) {
      where.format = query.format
    }

    // Keyword search
    if (query.q && query.q.trim()) {
      const searchTerm = query.q.trim()
      where.OR = [
        { title: { contains: searchTerm } },
        { description: { contains: searchTerm } },
        { categoryName: { contains: searchTerm } },
        { city: { contains: searchTerm } },
        { organizer: { name: { contains: searchTerm } } }
      ]
    }

    // Date filters
    const now = new Date()
    if (query.dateRange) {
      if (query.dateRange === 'today') {
        const startOfDay = new Date(now)
        startOfDay.setHours(0, 0, 0, 0)
        const endOfDay = new Date(now)
        endOfDay.setHours(23, 59, 59, 999)
        where.startAt = { gte: startOfDay, lte: endOfDay }
      } else if (query.dateRange === 'tomorrow') {
        const startOfTomorrow = new Date(now)
        startOfTomorrow.setDate(startOfTomorrow.getDate() + 1)
        startOfTomorrow.setHours(0, 0, 0, 0)
        const endOfTomorrow = new Date(startOfTomorrow)
        endOfTomorrow.setHours(23, 59, 59, 999)
        where.startAt = { gte: startOfTomorrow, lte: endOfTomorrow }
      } else if (query.dateRange === 'this_weekend') {
        const saturday = new Date(now)
        const day = now.getDay()
        const diff = (6 - day + 7) % 7
        saturday.setDate(now.getDate() + diff)
        saturday.setHours(0, 0, 0, 0)
        const sunday = new Date(saturday)
        sunday.setDate(saturday.getDate() + 1)
        sunday.setHours(23, 59, 59, 999)
        where.startAt = { gte: saturday, lte: sunday }
      } else if (query.dateRange === 'this_month') {
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59)
        where.startAt = { gte: now, lte: endOfMonth }
      }
    }

    // Free events only filter
    if (query.freeOnly) {
      where.ticketTypes = {
        some: {
          price: 0
        }
      }
    }

    // Order / Sorting
    let orderBy: any = { startAt: 'asc' }
    if (query.sortBy === 'popular') {
      orderBy = { isFeatured: 'desc' }
    }

    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        include: {
          organizer: {
            select: {
              id: true,
              name: true,
              logoUrl: true
            }
          },
          ticketTypes: {
            select: {
              price: true,
              category: true
            }
          },
          savedBy: currentUserId ? {
            where: { userId: currentUserId },
            select: { id: true }
          } : false
        }
      }),
      prisma.event.count({ where })
    ])

    // Format events for client consumption
    const items = events.map(event => {
      const prices = event.ticketTypes.map(t => t.price)
      const lowestPrice = prices.length ? Math.min(...prices) : 0
      const highestPrice = prices.length ? Math.max(...prices) : 0
      const isFree = lowestPrice === 0

      return {
        id: event.id,
        title: event.title,
        slug: event.slug,
        shortDescription: event.shortDescription,
        category: event.categoryName,
        format: event.format as EventFormat,
        status: event.status as EventStatus,
        city: event.city,
        venueName: event.venueName,
        venueAddress: event.venueAddress,
        startAt: event.startAt.toISOString(),
        endAt: event.endAt.toISOString(),
        coverImage: event.coverImage,
        lowestPrice,
        highestPrice,
        isFree,
        isSaved: currentUserId ? (event.savedBy && (event.savedBy as any[]).length > 0) : false,
        organizer: {
          id: event.organizer.id,
          name: event.organizer.name,
          logoUrl: event.organizer.logoUrl
        }
      }
    })

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      hasMore: page * limit < total
    }
  }

  static async getEventBySlugOrId(identifier: string, currentUserId?: string) {
    const event = await prisma.event.findFirst({
      where: {
        OR: [
          { id: identifier },
          { slug: identifier }
        ]
      },
      include: {
        organizer: true,
        category: true,
        venue: {
          include: {
            sections: {
              include: {
                seats: true
              }
            }
          }
        },
        ticketTypes: true,
        registrationQuestions: true,
        savedBy: currentUserId ? {
          where: { userId: currentUserId },
          select: { id: true }
        } : false
      }
    })

    if (!event) {
      throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')
    }

    const prices = event.ticketTypes.map(t => t.price)
    const lowestPrice = prices.length ? Math.min(...prices) : 0
    const highestPrice = prices.length ? Math.max(...prices) : 0
    const isFree = lowestPrice === 0

    let totalCapacity = 0
    let totalSold = 0

    const ticketTypes = event.ticketTypes.map(t => {
      totalCapacity += t.capacity
      totalSold += t.soldCount
      const availableCount = Math.max(0, t.capacity - t.soldCount)

      return {
        id: t.id,
        name: t.name,
        description: t.description,
        category: t.category as any,
        price: t.price,
        currency: t.currency,
        capacity: t.capacity,
        soldCount: t.soldCount,
        availableCount,
        minPerOrder: t.minPerOrder,
        maxPerOrder: t.maxPerOrder,
        salesStartAt: t.salesStartAt ? t.salesStartAt.toISOString() : null,
        salesEndAt: t.salesEndAt ? t.salesEndAt.toISOString() : null,
        requiresSeating: t.requiresSeating,
        isSoldOut: availableCount <= 0
      }
    })

    let seats: any[] = []
    if (event.venue && event.venue.sections) {
      seats = event.venue.sections.flatMap(section =>
        section.seats.map(seat => ({
          id: seat.id,
          sectionName: section.name,
          row: seat.row,
          seatNumber: seat.seatNumber,
          price: section.basePrice * seat.priceMultiplier,
          status: seat.status
        }))
      )
    }

    let galleryImages: string[] = []
    let faqs: any[] = []

    try {
      galleryImages = JSON.parse(event.galleryImages || '[]')
    } catch {}

    try {
      faqs = JSON.parse(event.faqs || '[]')
    } catch {}

    return {
      id: event.id,
      title: event.title,
      slug: event.slug,
      shortDescription: event.shortDescription,
      description: event.description,
      category: event.categoryName,
      format: event.format as EventFormat,
      status: event.status as EventStatus,
      city: event.city,
      venueName: event.venueName,
      venueAddress: event.venueAddress,
      onlineUrl: event.onlineUrl,
      startAt: event.startAt.toISOString(),
      endAt: event.endAt.toISOString(),
      timezone: event.timezone,
      coverImage: event.coverImage,
      galleryImages,
      agenda: event.agenda,
      faqs,
      policies: event.policies,
      lowestPrice,
      highestPrice,
      isFree,
      isSaved: currentUserId ? (event.savedBy && (event.savedBy as any[]).length > 0) : false,
      organizer: {
        id: event.organizer.id,
        name: event.organizer.name,
        slug: event.organizer.slug,
        description: event.organizer.description,
        logoUrl: event.organizer.logoUrl,
        bannerUrl: event.organizer.bannerUrl,
        website: event.organizer.website,
        supportEmail: event.organizer.supportEmail
      },
      ticketTypes,
      seats,
      registrationQuestions: event.registrationQuestions,
      totalCapacity,
      totalSold
    }
  }

  static async createEvent(organizerUserId: string, input: CreateEventInput) {
    // 1. Verify organizer profile
    let organizer = await prisma.organizerProfile.findFirst({
      where: {
        members: {
          some: { userId: organizerUserId }
        }
      }
    })

    if (!organizer) {
      // Auto-create organizer profile for the user
      const user = await prisma.user.findUnique({ where: { id: organizerUserId } })
      const orgName = `${user?.name || 'Organizer'}'s Events`
      const slug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(1000 + Math.random() * 9000)

      organizer = await prisma.organizerProfile.create({
        data: {
          ownerId: organizerUserId,
          name: orgName,
          slug,
          isVerified: true,
          members: {
            create: {
              userId: organizerUserId,
              role: 'OWNER'
            }
          }
        }
      })
    }

    // 2. Find or create category
    let category = await prisma.category.findFirst({
      where: {
        OR: [
          { name: input.category },
          { slug: input.category.toLowerCase().replace(/[^a-z0-9]+/g, '-') }
        ]
      }
    })

    if (!category) {
      category = await prisma.category.create({
        data: {
          name: input.category,
          slug: input.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        }
      })
    }

    const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(1000 + Math.random() * 9000)

    // 3. Create Event and TicketTypes in a transaction
    const newEvent = await prisma.$transaction(async (tx) => {
      const event = await tx.event.create({
        data: {
          organizerId: organizer!.id,
          categoryId: category!.id,
          title: input.title,
          slug,
          shortDescription: input.shortDescription,
          description: input.description,
          categoryName: category!.name,
          format: input.format,
          status: input.status,
          city: input.city,
          venueName: input.venueName,
          venueAddress: input.venueAddress,
          onlineUrl: input.onlineUrl,
          startAt: new Date(input.startAt),
          endAt: new Date(input.endAt),
          timezone: input.timezone,
          coverImage: input.coverImage,
          galleryImages: JSON.stringify(input.galleryImages || []),
          agenda: input.agenda,
          faqs: JSON.stringify(input.faqs || []),
          policies: input.policies
        }
      })

      // Create ticket types
      for (const tt of input.ticketTypes) {
        await tx.ticketType.create({
          data: {
            eventId: event.id,
            name: tt.name,
            description: tt.description,
            category: tt.category,
            price: tt.price,
            capacity: tt.capacity,
            minPerOrder: tt.minPerOrder || 1,
            maxPerOrder: tt.maxPerOrder || 10,
            salesStartAt: tt.salesStartAt ? new Date(tt.salesStartAt) : null,
            salesEndAt: tt.salesEndAt ? new Date(tt.salesEndAt) : null,
            requiresSeating: tt.requiresSeating || false
          }
        })
      }

      return event
    })

    return this.getEventBySlugOrId(newEvent.id, organizerUserId)
  }

  static async updateEvent(eventId: string, organizerUserId: string, input: UpdateEventInput) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        organizer: {
          include: { members: true }
        }
      }
    })

    if (!event) {
      throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')
    }

    // Ownership check (Rule 14 #16: An organizer cannot edit another organizer's event)
    const isMember = event.organizer.members.some(m => m.userId === organizerUserId)
    if (!isMember) {
      throw new AppError('You do not have permission to modify this event', 403, 'FORBIDDEN')
    }

    const data: any = { ...input }
    if (input.startAt) data.startAt = new Date(input.startAt)
    if (input.endAt) data.endAt = new Date(input.endAt)
    if (input.galleryImages) data.galleryImages = JSON.stringify(input.galleryImages)
    if (input.faqs) data.faqs = JSON.stringify(input.faqs)

    await prisma.event.update({
      where: { id: eventId },
      data
    })

    return this.getEventBySlugOrId(eventId, organizerUserId)
  }

  static async publishEvent(eventId: string, organizerUserId: string) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: {
        organizer: { include: { members: true } },
        ticketTypes: true
      }
    })

    if (!event) throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')

    const isMember = event.organizer.members.some(m => m.userId === organizerUserId)
    if (!isMember) throw new AppError('You do not have permission to publish this event', 403, 'FORBIDDEN')

    if (event.ticketTypes.length === 0) {
      throw new AppError('Cannot publish event without at least one ticket type', 400, 'NO_TICKETS')
    }

    const updated = await prisma.event.update({
      where: { id: eventId },
      data: { status: EventStatus.PUBLISHED }
    })

    return updated
  }

  static async unpublishEvent(eventId: string, organizerUserId: string) {
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: { organizer: { include: { members: true } } }
    })

    if (!event) throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')

    const isMember = event.organizer.members.some(m => m.userId === organizerUserId)
    if (!isMember) throw new AppError('Permission denied', 403, 'FORBIDDEN')

    const updated = await prisma.event.update({
      where: { id: eventId },
      data: { status: EventStatus.DRAFT }
    })

    return updated
  }

  static async toggleSaveEvent(userId: string, eventId: string) {
    const existing = await prisma.savedEvent.findUnique({
      where: {
        userId_eventId: { userId, eventId }
      }
    })

    if (existing) {
      await prisma.savedEvent.delete({
        where: { id: existing.id }
      })
      return { isSaved: false }
    } else {
      await prisma.savedEvent.create({
        data: { userId, eventId }
      })
      return { isSaved: true }
    }
  }

  static async listSavedEvents(userId: string) {
    const saved = await prisma.savedEvent.findMany({
      where: { userId },
      include: {
        event: {
          include: {
            organizer: true,
            ticketTypes: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return saved.map(s => {
      const e = s.event
      const prices = e.ticketTypes.map(t => t.price)
      return {
        id: e.id,
        title: e.title,
        slug: e.slug,
        city: e.city,
        startAt: e.startAt.toISOString(),
        coverImage: e.coverImage,
        lowestPrice: prices.length ? Math.min(...prices) : 0,
        organizerName: e.organizer.name
      }
    })
  }

  static async listCategories() {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: {
            events: {
              where: { status: EventStatus.PUBLISHED }
            }
          }
        }
      },
      orderBy: { name: 'asc' }
    })

    return categories.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description,
      icon: c.icon,
      imageUrl: c.imageUrl,
      eventCount: c._count.events
    }))
  }
}
