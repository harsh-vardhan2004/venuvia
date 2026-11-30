import { prisma } from '../../prisma'
import { StructuredEventDraft } from './ai-extractor'

export interface DuplicateCheckResult {
  isDuplicate: boolean
  reason?: string
  duplicateOfId?: string
}

export class EventDeduplicator {
  /**
   * Check if the event draft is a duplicate of any existing Event
   * or already captured DiscoveredEvent.
   */
  static async check(draft: StructuredEventDraft): Promise<DuplicateCheckResult> {
    const draftTitleNorm = this.normalizeTitle(draft.title)
    const draftDateDay = draft.startAt.split('T')[0]

    // 1. Check exact source URL match in DiscoveredEvent
    const urlMatch = await prisma.discoveredEvent.findFirst({
      where: { sourceUrl: draft.sourceUrl }
    })
    if (urlMatch) {
      return {
        isDuplicate: true,
        reason: `Exact source URL already indexed in discovered events (ID: ${urlMatch.id})`,
        duplicateOfId: urlMatch.id
      }
    }

    // 2. Check against live published Events in Venuvia
    const existingEvents = await prisma.event.findMany({
      where: {
        city: { equals: draft.city }
      },
      select: {
        id: true,
        title: true,
        slug: true,
        venueName: true,
        startAt: true
      }
    })

    for (const evt of existingEvents) {
      const evtTitleNorm = this.normalizeTitle(evt.title)
      const evtDateDay = evt.startAt.toISOString().split('T')[0]

      // Exact normalized title match in same city
      if (evtTitleNorm === draftTitleNorm) {
        return {
          isDuplicate: true,
          reason: `Matches existing published event title: "${evt.title}" (ID: ${evt.id})`,
          duplicateOfId: evt.id
        }
      }

      // High token similarity on the exact same date & city
      if (evtDateDay === draftDateDay) {
        const similarity = this.calculateTokenSimilarity(evtTitleNorm, draftTitleNorm)
        if (similarity >= 0.75) {
          return {
            isDuplicate: true,
            reason: `Highly similar event title (${Math.round(similarity * 100)}% match) on same date (${evtDateDay}): "${evt.title}"`,
            duplicateOfId: evt.id
          }
        }

        // Same venue and date collision
        if (evt.venueName && draft.venueName && this.normalizeTitle(evt.venueName) === this.normalizeTitle(draft.venueName)) {
          if (similarity >= 0.5) {
            return {
              isDuplicate: true,
              reason: `Same venue (${evt.venueName}) on ${evtDateDay} with similar title: "${evt.title}"`,
              duplicateOfId: evt.id
            }
          }
        }
      }
    }

    // 3. Check against previously discovered events in DiscoveredEvent table
    const existingDiscovered = await prisma.discoveredEvent.findMany({
      where: {
        city: draft.city,
        status: { in: ['PENDING', 'APPROVED'] }
      },
      select: {
        id: true,
        title: true,
        startAt: true,
        venueName: true
      }
    })

    for (const disc of existingDiscovered) {
      const discTitleNorm = this.normalizeTitle(disc.title)
      const discDateDay = disc.startAt.toISOString().split('T')[0]

      if (discTitleNorm === draftTitleNorm) {
        return {
          isDuplicate: true,
          reason: `Duplicate of pending/approved discovered event: "${disc.title}" (ID: ${disc.id})`,
          duplicateOfId: disc.id
        }
      }

      if (discDateDay === draftDateDay) {
        const similarity = this.calculateTokenSimilarity(discTitleNorm, draftTitleNorm)
        if (similarity >= 0.75) {
          return {
            isDuplicate: true,
            reason: `Similar discovered event (${Math.round(similarity * 100)}% match) on ${discDateDay}: "${disc.title}"`,
            duplicateOfId: disc.id
          }
        }
      }
    }

    return { isDuplicate: false }
  }

  /**
   * Normalize title string: lowercases, removes punctuation, trims extra spaces
   */
  public static normalizeTitle(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^\w\s]/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }

  /**
   * Jaccard token similarity between two normalized strings
   */
  private static calculateTokenSimilarity(strA: string, strB: string): number {
    const tokensA = new Set(strA.split(' ').filter((w) => w.length > 2))
    const tokensB = new Set(strB.split(' ').filter((w) => w.length > 2))

    if (tokensA.size === 0 || tokensB.size === 0) return 0

    let intersectionCount = 0
    tokensA.forEach((token) => {
      if (tokensB.has(token)) {
        intersectionCount++
      }
    })

    const unionCount = new Set([...tokensA, ...tokensB]).size
    return intersectionCount / unionCount
  }
}
