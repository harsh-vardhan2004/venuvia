import { Router } from 'express'
import { EventController } from '../controllers/event.controller'
import { authenticate, optionalAuth, requireRole } from '../middleware/auth'
import { validateBody, validateQuery } from '../middleware/validate'
import {
  CreateEventSchema,
  UpdateEventSchema,
  EventQuerySchema,
  UserRole
} from '@venuvia/shared'

const router = Router()

// Public discovery endpoints
router.get('/', optionalAuth, validateQuery(EventQuerySchema), EventController.list)
router.get('/categories', EventController.listCategories)
router.get('/saved', authenticate, EventController.listSaved)
router.get('/:id', optionalAuth, EventController.getById)

// Saved/Favorite toggle
router.post('/:id/save', authenticate, EventController.toggleSave)

// Organizer event management endpoints
router.post(
  '/',
  authenticate,
  requireRole(UserRole.ORGANIZER, UserRole.ADMIN),
  validateBody(CreateEventSchema),
  EventController.create
)

router.put(
  '/:id',
  authenticate,
  requireRole(UserRole.ORGANIZER, UserRole.ADMIN),
  validateBody(UpdateEventSchema),
  EventController.update
)

router.post(
  '/:id/publish',
  authenticate,
  requireRole(UserRole.ORGANIZER, UserRole.ADMIN),
  EventController.publish
)

router.post(
  '/:id/unpublish',
  authenticate,
  requireRole(UserRole.ORGANIZER, UserRole.ADMIN),
  EventController.unpublish
)

export default router
