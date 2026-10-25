import { Router } from 'express'
import { OrganizerController } from '../controllers/organizer.controller'
import { authenticate, requireRole } from '../middleware/auth'
import { validateBody } from '../middleware/validate'
import {
  CreatePromoCodeSchema,
  CreateOrganizerProfileSchema,
  UserRole
} from '@venuvia/shared'

const router = Router()

// All routes require ORGANIZER or ADMIN role
router.use(authenticate, requireRole(UserRole.ORGANIZER, UserRole.ADMIN))

router.get('/stats', OrganizerController.getStats)
router.get('/events', OrganizerController.getEvents)
router.get('/events/:eventId/attendees', OrganizerController.getAttendees)

router.get('/promos', OrganizerController.getPromos)
router.post('/promos', validateBody(CreatePromoCodeSchema), OrganizerController.createPromo)

router.put('/profile', validateBody(CreateOrganizerProfileSchema), OrganizerController.updateProfile)

export default router
