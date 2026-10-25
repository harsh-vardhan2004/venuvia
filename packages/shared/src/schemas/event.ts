import { z } from 'zod'
import { EventFormat, EventStatus, TicketTypeCategory } from '../enums'

export const CreateTicketTypeInputSchema = z.object({
  name: z.string().min(1, 'Ticket name is required').max(100),
  description: z.string().optional(),
  category: z.nativeEnum(TicketTypeCategory).default(TicketTypeCategory.PAID),
  price: z.number().min(0, 'Price must be 0 or greater'), // In integer INR minor units or whole INR
  capacity: z.number().int().min(1, 'Capacity must be at least 1'),
  minPerOrder: z.number().int().min(1).default(1),
  maxPerOrder: z.number().int().min(1).default(10),
  salesStartAt: z.string().or(z.date()).optional(),
  salesEndAt: z.string().or(z.date()).optional(),
  requiresSeating: z.boolean().default(false)
})

export const CreateEventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(200),
  shortDescription: z.string().max(300).optional(),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  format: z.nativeEnum(EventFormat).default(EventFormat.IN_PERSON),
  status: z.nativeEnum(EventStatus).default(EventStatus.DRAFT),
  
  // Location
  city: z.string().min(1, 'City is required'),
  venueName: z.string().optional(),
  venueAddress: z.string().optional(),
  onlineUrl: z.string().url().optional(),
  
  // Timing
  startAt: z.string().or(z.date()),
  endAt: z.string().or(z.date()),
  timezone: z.string().default('Asia/Kolkata'),
  
  // Media
  coverImage: z.string().url().or(z.string().min(1)),
  galleryImages: z.array(z.string()).default([]),
  
  // Additional details
  agenda: z.string().optional(),
  faqs: z.array(z.object({
    question: z.string(),
    answer: z.string()
  })).default([]),
  policies: z.string().optional(),
  
  // Ticket types to create along with event
  ticketTypes: z.array(CreateTicketTypeInputSchema).min(1, 'At least one ticket type is required')
})

export const UpdateEventSchema = CreateEventSchema.partial().omit({ ticketTypes: true })

export const EventQuerySchema = z.object({
  q: z.string().optional(),
  city: z.string().optional(),
  category: z.string().optional(),
  format: z.nativeEnum(EventFormat).optional(),
  freeOnly: z.preprocess((val) => val === 'true' || val === true, z.boolean()).optional(),
  dateRange: z.enum(['today', 'tomorrow', 'this_weekend', 'this_month', 'all']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  sortBy: z.enum(['upcoming', 'price_asc', 'price_desc', 'popular']).default('upcoming'),
  page: z.preprocess((val) => Number(val) || 1, z.number().int().min(1)).default(1),
  limit: z.preprocess((val) => Number(val) || 12, z.number().int().min(1).max(50)).default(12),
  organizerId: z.string().optional(),
  status: z.nativeEnum(EventStatus).optional()
})

export type CreateEventInput = z.infer<typeof CreateEventSchema>
export type UpdateEventInput = z.infer<typeof UpdateEventSchema>
export type EventQueryInput = z.infer<typeof EventQuerySchema>
export type CreateTicketTypeInput = z.infer<typeof CreateTicketTypeInputSchema>
