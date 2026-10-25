import { Request, Response, NextFunction } from 'express'
import { EventService } from '../services/event.service'

export class EventController {
  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await EventService.listEvents(req.query as any, req.user?.id)
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.getEventBySlugOrId(req.params.id, req.user?.id)
      return res.status(200).json({
        success: true,
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.createEvent(req.user!.id, req.body)
      return res.status(201).json({
        success: true,
        message: 'Event created successfully',
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.updateEvent(req.params.id, req.user!.id, req.body)
      return res.status(200).json({
        success: true,
        message: 'Event updated successfully',
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async publish(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.publishEvent(req.params.id, req.user!.id)
      return res.status(200).json({
        success: true,
        message: 'Event published to discovery',
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async unpublish(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await EventService.unpublishEvent(req.params.id, req.user!.id)
      return res.status(200).json({
        success: true,
        message: 'Event moved to draft',
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async toggleSave(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await EventService.toggleSaveEvent(req.user!.id, req.params.id)
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async listSaved(req: Request, res: Response, next: NextFunction) {
    try {
      const saved = await EventService.listSavedEvents(req.user!.id)
      return res.status(200).json({
        success: true,
        data: saved
      })
    } catch (error) {
      next(error)
    }
  }

  static async listCategories(req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await EventService.listCategories()
      return res.status(200).json({
        success: true,
        data: categories
      })
    } catch (error) {
      next(error)
    }
  }
}
