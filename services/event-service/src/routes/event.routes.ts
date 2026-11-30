import { Router } from 'express'
import { EventController } from '../controllers/event.controller'

export const eventRouter = Router()

// Public endpoints
eventRouter.get('/', EventController.list)
eventRouter.get('/categories', EventController.getCategories)
eventRouter.get('/:id', EventController.getById)

// Organizer management
eventRouter.post('/', EventController.create)
eventRouter.put('/:id', EventController.update)
eventRouter.post('/:id/publish', EventController.publish)
eventRouter.post('/:id/unpublish', EventController.unpublish)

// Inter-service endpoints (used by Booking Service & Gateway)
eventRouter.post('/internal/:id/deduct-inventory', EventController.deductInventory)
eventRouter.get('/internal/stats', EventController.getStats)
