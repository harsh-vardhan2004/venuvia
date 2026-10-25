import { Router } from 'express'
import { TicketController } from '../controllers/ticket.controller'
import { authenticate, requireRole } from '../middleware/auth'
import { validateBody } from '../middleware/validate'
import { CheckInTicketSchema, UserRole } from '@venuvia/shared'

const router = Router()

// Attendee tickets
router.get('/my-tickets', authenticate, TicketController.getMyTickets)
router.get('/:id', authenticate, TicketController.getById)

// Organizer check-in scanner verification
router.post(
  '/check-in',
  authenticate,
  requireRole(UserRole.ORGANIZER, UserRole.ADMIN),
  validateBody(CheckInTicketSchema),
  TicketController.checkIn
)

export default router
