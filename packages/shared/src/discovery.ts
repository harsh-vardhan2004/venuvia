import { z } from 'zod'

export enum DiscoveredEventStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  DUPLICATE = 'DUPLICATE'
}

export enum ExtractionMethod {
  AI_EXTRACTED = 'AI_EXTRACTED',
  RULE_BASED = 'RULE_BASED'
}

export interface DiscoveredEventItem {
  id: string
  title: string
  description: string
  summary?: string | null
  category: string
  city: string
  venueName?: string | null
  venueAddress?: string | null
  startAt: string
  endAt: string
  price: number
  currency: string
  coverImage?: string | null
  organizerName?: string | null
  sourceUrl: string
  sourceWebsite: string
  collectedAt: string
  status: DiscoveredEventStatus | string
  isDuplicate: boolean
  duplicateReason?: string | null
  duplicateOfId?: string | null
  extractionMethod: ExtractionMethod | string
  aiConfidence?: number | null
  publishedEventId?: string | null
  reviewedBy?: string | null
  reviewedAt?: string | null
  reviewNotes?: string | null
  createdAt: string
  updatedAt: string
}

export interface DiscoveryJobStatus {
  id?: string
  status: 'IDLE' | 'RUNNING' | 'COMPLETED' | 'FAILED'
  currentStep?: string
  city?: string | null
  source?: string | null
  eventsFound: number
  eventsProcessed: number
  duplicatesFound: number
  failedRecords: number
  pendingApprovalCount: number
  startedAt?: string | null
  completedAt?: string | null
  errorDetails?: string | null
}

export interface DiscoverySourceInfo {
  id: string
  name: string
  url: string
  domain: string
  supportedCities: string[]
  categories: string[]
  isPermitted: boolean
  complianceNotes: string
}

export const StartDiscoverySchema = z.object({
  city: z.string().optional().default('All cities'),
  sourceId: z.string().optional().default('all'),
  limit: z.number().int().min(1).max(50).optional().default(10),
  forceRuleBased: z.boolean().optional().default(false)
})

export type StartDiscoveryInput = z.input<typeof StartDiscoverySchema>

export const UpdateDiscoveredEventSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  summary: z.string().optional(),
  category: z.string().optional(),
  city: z.string().optional(),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  startAt: z.string().optional(),
  endAt: z.string().optional(),
  price: z.number().min(0).optional(),
  coverImage: z.string().url().optional(),
  organizerName: z.string().optional(),
  reviewNotes: z.string().optional()
})

export type UpdateDiscoveredEventInput = z.infer<typeof UpdateDiscoveredEventSchema>
