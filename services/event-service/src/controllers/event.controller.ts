import { Request, Response, NextFunction } from 'express'
import { EventService } from '../services/event.service'
import { CreateEventSchema, UpdateEventSchema, EventQuerySchema } from '@venuvia/shared'

export class EventController {
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = EventQuerySchema.parse(req.query)
      const result = await EventService.listEvents(validated)
      res.json({ success: true, data: result })
    } catch (err) {
      next(err)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.getByIdOrSlug(req.params.id)
      res.json({ success: true, data: event })
    } catch (err) {
      next(err)
    }
  }

  static async getCategories(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await EventService.getCategories()
      res.json({ success: true, data: categories })
    } catch (err) {
      next(err)
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const organizerId = (req.headers['x-user-id'] as string) || (req as any).user?.id || 'demo-organizer'
      const validated = CreateEventSchema.parse(req.body)
      const event = await EventService.createEvent(organizerId, validated)
      res.status(201).json({ success: true, data: event })
    } catch (err) {
      next(err)
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const organizerId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!organizerId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const validated = UpdateEventSchema.parse(req.body)
      const event = await EventService.updateEvent(req.params.id, organizerId, validated)
      res.json({ success: true, data: event })
    } catch (err) {
      next(err)
    }
  }

  static async publish(req: Request, res: Response, next: NextFunction) {
    try {
      const organizerId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!organizerId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const event = await EventService.publishEvent(req.params.id, organizerId)
      res.json({ success: true, data: event })
    } catch (err) {
      next(err)
    }
  }

  static async unpublish(req: Request, res: Response, next: NextFunction) {
    try {
      const organizerId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!organizerId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const event = await EventService.unpublishEvent(req.params.id, organizerId)
      res.json({ success: true, data: event })
    } catch (err) {
      next(err)
    }
  }

  static async deductInventory(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await EventService.deductInventory(req.params.id, req.body.items)
      res.json({ success: true, data: result })
    } catch (err) {
      next(err)
    }
  }

  static async getStats(_req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await EventService.getStats()
      res.json({ success: true, data: stats })
    } catch (err) {
      next(err)
    }
  }
}
