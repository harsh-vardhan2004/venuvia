import { Request, Response, NextFunction } from 'express'
import { AdminService } from '../services/admin.service'

export class AdminController {
  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await AdminService.getPlatformStats()
      return res.status(200).json({
        success: true,
        data: stats
      })
    } catch (error) {
      next(error)
    }
  }

  static async listUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string || '1', 10)
      const limit = parseInt(req.query.limit as string || '20', 10)
      const role = req.query.role as any
      const search = req.query.q as string

      const result = await AdminService.listUsers(page, limit, role, search)
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async toggleSuspension(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AdminService.toggleUserSuspension(req.params.id, req.user!.id)
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async moderateEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const event = await AdminService.moderateEvent(req.params.id, req.body, req.user!.id)
      return res.status(200).json({
        success: true,
        message: 'Event status updated by administrator',
        data: event
      })
    } catch (error) {
      next(error)
    }
  }

  static async listLogs(req: Request, res: Response, next: NextFunction) {
    try {
      const logs = await AdminService.listAuditLogs()
      return res.status(200).json({
        success: true,
        data: logs
      })
    } catch (error) {
      next(error)
    }
  }
}
