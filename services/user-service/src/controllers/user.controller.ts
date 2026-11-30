import { Request, Response, NextFunction } from 'express'
import { UserService } from '../services/user.service'
import { UpdateProfileSchema } from '@venuvia/shared'

export class UserController {
  static async createInternalUser(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.createOrUpdateProfile(req.body)
      res.status(201).json({ success: true, data: user })
    } catch (err) {
      next(err)
    }
  }

  static async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const profile = await UserService.getProfile(userId)
      res.json({ success: true, data: profile })
    } catch (err) {
      next(err)
    }
  }

  static async updateMe(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const validated = UpdateProfileSchema.parse(req.body)
      const updated = await UserService.updateProfile(userId, validated)
      res.json({ success: true, data: updated })
    } catch (err) {
      next(err)
    }
  }

  static async getSavedEvents(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const savedEventIds = await UserService.getSavedEvents(userId)
      res.json({ success: true, data: savedEventIds })
    } catch (err) {
      next(err)
    }
  }

  static async toggleSaveEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const { eventId } = req.params
      const result = await UserService.toggleSavedEvent(userId, eventId)
      res.json({ success: true, data: result })
    } catch (err) {
      next(err)
    }
  }

  static async getUserById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await UserService.getUserById(req.params.id)
      if (!user) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } })
      }
      res.json({ success: true, data: user })
    } catch (err) {
      next(err)
    }
  }
}
