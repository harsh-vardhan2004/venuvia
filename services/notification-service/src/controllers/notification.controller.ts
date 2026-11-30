import { Request, Response, NextFunction } from 'express'
import { NotificationService } from '../services/notification.service'

export class NotificationController {
  static async getMyNotifications(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const notifications = await NotificationService.getMyNotifications(userId)
      res.json({ success: true, data: notifications })
    } catch (err) {
      next(err)
    }
  }

  static async getHistory(_req: Request, res: Response, next: NextFunction) {
    try {
      const history = await NotificationService.getHistory()
      res.json({ success: true, data: history })
    } catch (err) {
      next(err)
    }
  }

  static async triggerNotification(req: Request, res: Response, next: NextFunction) {
    try {
      const notification = await NotificationService.triggerNotification(req.body)
      res.status(201).json({ success: true, data: notification })
    } catch (err) {
      next(err)
    }
  }
}
