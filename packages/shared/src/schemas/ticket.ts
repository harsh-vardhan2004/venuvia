import { z } from 'zod'

export const CheckInTicketSchema = z.object({
  ticketNumber: z.string().min(1, 'Ticket number or QR code payload is required'),
  eventId: z.string().optional()
})

export type CheckInTicketInput = z.infer<typeof CheckInTicketSchema>
