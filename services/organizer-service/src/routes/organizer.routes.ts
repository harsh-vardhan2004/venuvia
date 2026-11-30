import { Router } from 'express'
import { OrganizerController } from '../controllers/organizer.controller'

export const organizerRouter = Router()

organizerRouter.get('/profile', OrganizerController.getProfile)
organizerRouter.put('/profile', OrganizerController.updateProfile)
organizerRouter.get('/stats', OrganizerController.getStats)
organizerRouter.get('/events', OrganizerController.getEvents)
organizerRouter.get('/events/:eventId/attendees', OrganizerController.getAttendees)
