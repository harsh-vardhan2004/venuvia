import { prisma } from '../../prisma'
import {
  DiscoveredEventStatus,
  StartDiscoveryInput,
  UpdateDiscoveredEventInput,
  DiscoveryJobStatus
} from '@venuvia/shared'
import { PERMITTED_SOURCES, getSourceById, PermittedSource } from './allowlist'
import { EventScraper } from './scraper'
import { AiEventExtractor, StructuredEventDraft } from './ai-extractor'
import { EventDeduplicator } from './deduplicator'

export class DiscoveryService {
  // In-memory active job tracker for responsive status polling
  private static activeJob: DiscoveryJobStatus = {
    status: 'IDLE',
    currentStep: 'Idle. Ready to discover events.',
    eventsFound: 0,
    eventsProcessed: 0,
    duplicatesFound: 0,
    failedRecords: 0,
    pendingApprovalCount: 0
  }

  /**
   * Starts non-blocking background discovery job
   */
  static async startDiscovery(input: StartDiscoveryInput, adminUserId: string) {
    if (this.activeJob.status === 'RUNNING') {
      return {
        success: false,
        message: 'A discovery job is already actively running. Please wait for it to complete.',
        status: this.activeJob
      }
    }

    // Initialize job in database
    const dbJob = await prisma.discoveryJob.create({
      data: {
        city: input.city,
        source: input.sourceId,
        status: 'RUNNING',
        triggeredBy: adminUserId
      }
    })

    this.activeJob = {
      id: dbJob.id,
      status: 'RUNNING',
      currentStep: 'Initializing permitted source scrapers...',
      city: input.city,
      source: input.sourceId,
      eventsFound: 0,
      eventsProcessed: 0,
      duplicatesFound: 0,
      failedRecords: 0,
      pendingApprovalCount: 0,
      startedAt: new Date().toISOString()
    }

    // Run in background asynchronously (fire & forget, non-blocking)
    this.runDiscoveryWorkflow(dbJob.id, input).catch((err) => {
      console.error('[DiscoveryService] Background discovery error:', err)
      this.activeJob.status = 'FAILED'
      this.activeJob.errorDetails = err.message
      this.activeJob.completedAt = new Date().toISOString()
      prisma.discoveryJob.update({
        where: { id: dbJob.id },
        data: { status: 'FAILED', errorDetails: err.message, completedAt: new Date() }
      }).catch(() => {})
    })

    return {
      success: true,
      message: `AI Event Discovery started for ${input.city || 'all cities'}.`,
      jobId: dbJob.id
    }
  }

  /**
   * Background orchestration workflow
   */
  private static async runDiscoveryWorkflow(jobId: string, input: StartDiscoveryInput) {
    console.log(`[DiscoveryService] 🚀 Starting AI Event Discovery (Job ID: ${jobId})...`)

    // Determine target sources
    let sources: PermittedSource[] = PERMITTED_SOURCES
    if (input.sourceId && input.sourceId !== 'all') {
      const match = getSourceById(input.sourceId)
      if (match) sources = [match]
    }

    const cityFilter = input.city === 'All cities' ? undefined : input.city
    let totalFound = 0
    let totalProcessed = 0
    let totalDuplicates = 0
    let totalFailed = 0

    for (const source of sources) {
      this.activeJob.currentStep = `Collecting events from ${source.name}...`
      try {
        const rawEvents = await EventScraper.collectEvents(source, cityFilter, input.limit || 10)
        totalFound += rawEvents.length
        this.activeJob.eventsFound = totalFound

        for (const raw of rawEvents) {
          try {
            this.activeJob.currentStep = `Processing "${raw.rawTitle.slice(0, 35)}..." with AI extractor...`

            // 1. AI or Rule-Based Extraction
            const draft: StructuredEventDraft = await AiEventExtractor.extract(raw, input.forceRuleBased)

            // 2. Duplicate Detection
            const dupCheck = await EventDeduplicator.check(draft)
            const isDuplicate = dupCheck.isDuplicate
            const status = isDuplicate ? DiscoveredEventStatus.DUPLICATE : DiscoveredEventStatus.PENDING

            if (isDuplicate) {
              totalDuplicates++
              this.activeJob.duplicatesFound = totalDuplicates

              // If already tracked in DiscoveredEvent, do not inflate database with redundant copies
              if (dupCheck.reason?.includes('already indexed in discovered events')) {
                totalProcessed++
                this.activeJob.eventsProcessed = totalProcessed
                continue
              }
            }

            // 3. Database Persistence
            await prisma.discoveredEvent.create({
              data: {
                title: draft.title,
                description: draft.description,
                summary: draft.summary,
                category: draft.category,
                city: draft.city,
                venueName: draft.venueName,
                venueAddress: draft.venueAddress,
                startAt: new Date(draft.startAt),
                endAt: new Date(draft.endAt),
                price: draft.price,
                currency: draft.currency,
                coverImage: draft.coverImage,
                organizerName: draft.organizerName,
                sourceUrl: draft.sourceUrl,
                sourceWebsite: draft.sourceWebsite,
                status,
                isDuplicate,
                duplicateReason: dupCheck.reason,
                duplicateOfId: dupCheck.duplicateOfId,
                extractionMethod: draft.extractionMethod,
                aiConfidence: draft.aiConfidence,
                rawContent: draft.rawContent
              }
            })

            totalProcessed++
            this.activeJob.eventsProcessed = totalProcessed
          } catch (itemErr: any) {
            console.error(`[DiscoveryService] Failed to process event item:`, itemErr.message)
            totalFailed++
            this.activeJob.failedRecords = totalFailed
          }
        }
      } catch (sourceErr: any) {
        console.error(`[DiscoveryService] Error scraping source ${source.name}:`, sourceErr.message)
      }
    }

    // Refresh pending count
    const pendingCount = await prisma.discoveredEvent.count({
      where: { status: 'PENDING' }
    })

    this.activeJob.status = 'COMPLETED'
    this.activeJob.currentStep = 'Discovery run completed successfully.'
    this.activeJob.completedAt = new Date().toISOString()
    this.activeJob.pendingApprovalCount = pendingCount

    await prisma.discoveryJob.update({
      where: { id: jobId },
      data: {
        status: 'COMPLETED',
        eventsFound: totalFound,
        eventsProcessed: totalProcessed,
        duplicatesFound: totalDuplicates,
        failedRecords: totalFailed,
        completedAt: new Date()
      }
    })

    console.log(`[DiscoveryService] ✅ Finished discovery. Processed ${totalProcessed} events (${totalDuplicates} duplicates, ${totalFailed} failed).`)
  }

  /**
   * Get current live status & aggregated counts
   */
  static async getStatus(): Promise<DiscoveryJobStatus> {
    const [totalDiscovered, pendingApprovalCount, duplicatesCount, approvedCount, rejectedCount] = await Promise.all([
      prisma.discoveredEvent.count(),
      prisma.discoveredEvent.count({ where: { status: 'PENDING' } }),
      prisma.discoveredEvent.count({ where: { isDuplicate: true } }),
      prisma.discoveredEvent.count({ where: { status: 'APPROVED' } }),
      prisma.discoveredEvent.count({ where: { status: 'REJECTED' } })
    ])

    return {
      ...this.activeJob,
      eventsFound: totalDiscovered,
      pendingApprovalCount,
      duplicatesFound: duplicatesCount
    }
  }

  /**
   * List discovered events with filters
   */
  static async listDiscoveredEvents(query: {
    status?: string
    city?: string
    q?: string
    page?: number
    limit?: number
  }) {
    const page = Math.max(1, query.page || 1)
    const limit = Math.min(50, Math.max(1, query.limit || 20))
    const skip = (page - 1) * limit

    const where: any = {}
    if (query.status && query.status !== 'ALL') {
      where.status = query.status
    }
    if (query.city && query.city !== 'All cities') {
      where.city = { contains: query.city }
    }
    if (query.q) {
      where.OR = [
        { title: { contains: query.q } },
        { description: { contains: query.q } },
        { venueName: { contains: query.q } }
      ]
    }

    const [items, total] = await Promise.all([
      prisma.discoveredEvent.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.discoveredEvent.count({ where })
    ])

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  }

  /**
   * Get discovered event details by ID
   */
  static async getDiscoveredEventById(id: string) {
    const event = await prisma.discoveredEvent.findUnique({ where: { id } })
    if (!event) {
      const error: any = new Error('Discovered event not found')
      error.statusCode = 404
      throw error
    }
    return event
  }

  /**
   * Update details of a discovered event before approval
   */
  static async updateDiscoveredEvent(id: string, data: UpdateDiscoveredEventInput, adminUserId: string) {
    const existing = await prisma.discoveredEvent.findUnique({ where: { id } })
    if (!existing) {
      const error: any = new Error('Discovered event not found')
      error.statusCode = 404
      throw error
    }

    const updated = await prisma.discoveredEvent.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.summary && { summary: data.summary }),
        ...(data.category && { category: data.category }),
        ...(data.city && { city: data.city }),
        ...(data.venueName && { venueName: data.venueName }),
        ...(data.venueAddress && { venueAddress: data.venueAddress }),
        ...(data.startAt && { startAt: new Date(data.startAt) }),
        ...(data.endAt && { endAt: new Date(data.endAt) }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.coverImage && { coverImage: data.coverImage }),
        ...(data.organizerName && { organizerName: data.organizerName }),
        ...(data.reviewNotes && { reviewNotes: data.reviewNotes })
      }
    })

    return updated
  }

  /**
   * Approve a discovered event and promote it to the live Venuvia Event catalog!
   */
  static async approveDiscoveredEvent(id: string, adminUserId: string, reviewNotes?: string) {
    const item = await prisma.discoveredEvent.findUnique({ where: { id } })
    if (!item) {
      const error: any = new Error('Discovered event not found')
      error.statusCode = 404
      throw error
    }

    if (item.status === DiscoveredEventStatus.APPROVED && item.publishedEventId) {
      const error: any = new Error('This event has already been approved and published.')
      error.statusCode = 400
      throw error
    }

    // 1. Resolve or Create Category
    let category = await prisma.category.findFirst({
      where: { name: { contains: item.category } }
    })
    if (!category) {
      category = await prisma.category.findFirst() || await prisma.category.create({
        data: {
          name: item.category || 'Arts',
          slug: (item.category || 'arts').toLowerCase().replace(/\s+/g, '-'),
          description: `${item.category} events in India`
        }
      })
    }

    // 2. Resolve or Create Venue
    let venue = await prisma.venue.findFirst({
      where: {
        name: item.venueName || `${item.city} Cultural Hall`,
        city: item.city
      }
    })
    if (!venue) {
      venue = await prisma.venue.create({
        data: {
          name: item.venueName || `${item.city} Cultural Precinct`,
          address: item.venueAddress || `${item.city}, India`,
          city: item.city,
          country: 'India',
          capacity: 500
        }
      })
    }

    // 3. Resolve or Create System Organizer Profile
    let organizer = await prisma.organizerProfile.findFirst({
      where: { name: item.organizerName || 'Venuvia Curated Discovery' }
    })
    if (!organizer) {
      // Find an admin user to own the scraped/curated profile
      const adminUser = await prisma.user.findFirst({
        where: { role: 'ADMIN' }
      })
      const ownerId = adminUser ? adminUser.id : adminUserId

      const orgSlug = `org-${(item.organizerName || 'curated').toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString(36)}`
      organizer = await prisma.organizerProfile.create({
        data: {
          name: item.organizerName || 'Venuvia Curated Discovery',
          slug: orgSlug,
          description: `Authorized event listings curated from ${item.sourceWebsite}.`,
          isVerified: true,
          ownerId
        }
      })
    }

    // 4. Create Live Event in Venuvia
    const baseSlug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60)
    const slug = `${baseSlug}-${Date.now().toString(36)}`

    const publishedEvent = await prisma.event.create({
      data: {
        title: item.title,
        slug,
        shortDescription: item.summary || item.description.slice(0, 140),
        description: item.description,
        categoryName: category.name,
        categoryId: category.id,
        organizerId: organizer.id,
        venueId: venue.id,
        format: 'IN_PERSON',
        status: 'PUBLISHED', // Approved events become publicly visible!
        isFeatured: false,
        city: item.city,
        venueName: venue.name,
        venueAddress: venue.address,
        startAt: item.startAt,
        endAt: item.endAt,
        timezone: 'Asia/Kolkata',
        coverImage: item.coverImage || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80',
        policies: `Attribution: Discovered from ${item.sourceWebsite} (${item.sourceUrl}). Verified by Venuvia Administrators.`
      }
    })

    // 5. Create default ticket type
    await prisma.ticketType.create({
      data: {
        eventId: publishedEvent.id,
        name: item.price === 0 ? 'Free Entry Pass' : 'General Admission',
        description: item.price === 0 ? 'Complimentary RSVP entry' : 'Standard admission pass',
        price: item.price,
        currency: 'INR',
        category: item.price === 0 ? 'FREE' : 'PAID',
        capacity: 250,
        minPerOrder: 1,
        maxPerOrder: 6
      }
    })

    // 6. Update DiscoveredEvent record status
    const updated = await prisma.discoveredEvent.update({
      where: { id },
      data: {
        status: DiscoveredEventStatus.APPROVED,
        publishedEventId: publishedEvent.id,
        reviewedBy: adminUserId,
        reviewedAt: new Date(),
        reviewNotes: reviewNotes || 'Approved and published to public marketplace by administrator.'
      }
    })

    return {
      discoveredEvent: updated,
      publishedEvent
    }
  }

  /**
   * Reject a discovered event
   */
  static async rejectDiscoveredEvent(id: string, adminUserId: string, reason?: string) {
    const existing = await prisma.discoveredEvent.findUnique({ where: { id } })
    if (!existing) {
      const error: any = new Error('Discovered event not found')
      error.statusCode = 404
      throw error
    }

    const updated = await prisma.discoveredEvent.update({
      where: { id },
      data: {
        status: DiscoveredEventStatus.REJECTED,
        reviewedBy: adminUserId,
        reviewedAt: new Date(),
        reviewNotes: reason || 'Rejected by administrator during quality review.'
      }
    })

    return updated
  }

  /**
   * Get permitted sources
   */
  static getSources() {
    return PERMITTED_SOURCES
  }
}
