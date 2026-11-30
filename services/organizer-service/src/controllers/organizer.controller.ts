import { Request, Response, NextFunction } from 'express'
import { OrganizerService } from '../services/organizer.service'

export class OrganizerController {
  static async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id || 'demo-organizer'
      const organizer = await OrganizerService.getOrganizerForUser(userId)
      res.json({ success: true, data: organizer })
    } catch (err) {
      next(err)
    }
  }

  static async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      const organizer = await OrganizerService.getOrganizerForUser(userId)
      if (!organizer) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Organizer profile not found' } })
      }
      const updated = await OrganizerService.updateProfile(organizer.id, req.body)
      res.json({ success: true, data: updated })
    } catch (err) {
      next(err)
    }
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id || 'demo-organizer'
      const organizer = await OrganizerService.getOrganizerForUser(userId)
      const stats = await OrganizerService.getDashboardStats(organizer?.id || userId)
      res.json({ success: true, data: stats })
    } catch (err) {
      next(err)
    }
  }

  static async getEvents(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id || 'demo-organizer'
      const organizer = await OrganizerService.getOrganizerForUser(userId)
      const events = await OrganizerService.getEvents(organizer?.id || userId)
      res.json({ success: true, data: events })
    } catch (err) {
      next(err)
    }
  }

  static async getAttendees(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventId } = req.params
      const attendees = await OrganizerService.getAttendees(eventId)
      res.json({ success: true, data: attendees })
    } catch (err) {
      next(err)
    }
  }
}
