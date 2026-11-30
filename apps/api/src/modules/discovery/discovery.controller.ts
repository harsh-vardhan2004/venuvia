import { Request, Response, NextFunction } from 'express'
import { StartDiscoverySchema, UpdateDiscoveredEventSchema } from '@venuvia/shared'
import { DiscoveryService } from './discovery.service'

export class DiscoveryController {
  static async start(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = StartDiscoverySchema.parse(req.body || {})
      const adminUserId = req.user!.id
      const result = await DiscoveryService.startDiscovery(validated, adminUserId)
      return res.status(200).json(result)
    } catch (err) {
      next(err)
    }
  }

  static async getStatus(_req: Request, res: Response, next: NextFunction) {
    try {
      const status = await DiscoveryService.getStatus()
      return res.status(200).json({
        success: true,
        data: status
      })
    } catch (err) {
      next(err)
    }
  }

  static async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, city, q, page, limit } = req.query
      const result = await DiscoveryService.listDiscoveredEvents({
        status: status as string,
        city: city as string,
        q: q as string,
        page: page ? parseInt(page as string, 10) : 1,
        limit: limit ? parseInt(limit as string, 10) : 20
      })
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (err) {
      next(err)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await DiscoveryService.getDiscoveredEventById(req.params.id)
      return res.status(200).json({
        success: true,
        data: event
      })
    } catch (err) {
      next(err)
    }
  }

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = UpdateDiscoveredEventSchema.parse(req.body)
      const adminUserId = req.user!.id
      const updated = await DiscoveryService.updateDiscoveredEvent(req.params.id, validated, adminUserId)
      return res.status(200).json({
        success: true,
        message: 'Discovered event details updated successfully',
        data: updated
      })
    } catch (err) {
      next(err)
    }
  }

  static async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const { reviewNotes } = req.body || {}
      const adminUserId = req.user!.id
      const result = await DiscoveryService.approveDiscoveredEvent(req.params.id, adminUserId, reviewNotes)
      return res.status(200).json({
        success: true,
        message: 'Event successfully approved and published to Venuvia marketplace!',
        data: result
      })
    } catch (err) {
      next(err)
    }
  }

  static async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const { reason } = req.body || {}
      const adminUserId = req.user!.id
      const updated = await DiscoveryService.rejectDiscoveredEvent(req.params.id, adminUserId, reason)
      return res.status(200).json({
        success: true,
        message: 'Event has been rejected.',
        data: updated
      })
    } catch (err) {
      next(err)
    }
  }

  static async getSources(_req: Request, res: Response, next: NextFunction) {
    try {
      const sources = DiscoveryService.getSources()
      return res.status(200).json({
        success: true,
        data: sources
      })
    } catch (err) {
      next(err)
    }
  }
}
