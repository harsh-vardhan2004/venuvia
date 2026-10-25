import { z } from 'zod'
import { DiscountType } from '../enums'

export const CreateOrganizerProfileSchema = z.object({
  name: z.string().min(2, 'Organizer name must be at least 2 characters').max(100),
  description: z.string().max(1000).optional(),
  logoUrl: z.string().url().optional(),
  bannerUrl: z.string().url().optional(),
  website: z.string().url().optional(),
  supportEmail: z.string().email().optional(),
  supportPhone: z.string().optional()
})

export const CreatePromoCodeSchema = z.object({
  eventId: z.string().min(1, 'Event ID is required'),
  code: z.string().min(2, 'Code must be at least 2 characters').max(30).toUpperCase().trim(),
  discountType: z.nativeEnum(DiscountType).default(DiscountType.PERCENTAGE),
  discountValue: z.number().positive('Discount value must be positive'),
  maxUses: z.number().int().positive().optional(),
  expiresAt: z.string().or(z.date()).optional()
})

export type CreateOrganizerProfileInput = z.infer<typeof CreateOrganizerProfileSchema>
export type CreatePromoCodeInput = z.infer<typeof CreatePromoCodeSchema>
