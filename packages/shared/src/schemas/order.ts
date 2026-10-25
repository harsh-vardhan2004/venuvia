import { z } from 'zod'

export const OrderItemInputSchema = z.object({
  ticketTypeId: z.string().min(1, 'Ticket type is required'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1').max(20),
  seatIds: z.array(z.string()).optional()
})

export const AttendeeInfoInputSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional()
})

export const CreateOrderSchema = z.object({
  eventId: z.string().min(1, 'Event is required'),
  items: z.array(OrderItemInputSchema).min(1, 'Select at least one ticket'),
  attendee: AttendeeInfoInputSchema,
  promoCode: z.string().optional(),
  idempotencyKey: z.string().optional()
})

export const ApplyPromoCodeSchema = z.object({
  eventId: z.string().min(1, 'Event is required'),
  code: z.string().min(1, 'Promo code is required')
})

export const VerifyPaymentSchema = z.object({
  orderId: z.string().min(1, 'Order ID is required'),
  razorpayPaymentId: z.string().optional(),
  razorpayOrderId: z.string().optional(),
  razorpaySignature: z.string().optional()
})

export type CreateOrderInput = z.infer<typeof CreateOrderSchema>
export type ApplyPromoCodeInput = z.infer<typeof ApplyPromoCodeSchema>
export type VerifyPaymentInput = z.infer<typeof VerifyPaymentSchema>
