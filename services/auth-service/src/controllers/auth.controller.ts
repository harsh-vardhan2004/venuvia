import { Request, Response, NextFunction } from 'express'
import { AuthService } from '../services/auth.service'
import { RegisterSchema, LoginSchema } from '@venuvia/shared'

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = RegisterSchema.parse(req.body)
      const result = await AuthService.register(validated, req.ip, req.headers['user-agent'])

      res.cookie('venuvia_token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      })

      res.status(201).json({
        success: true,
        data: result
      })
    } catch (err) {
      next(err)
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = LoginSchema.parse(req.body)
      const result = await AuthService.login(validated, req.ip, req.headers['user-agent'])

      res.cookie('venuvia_token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      })

      res.json({
        success: true,
        data: result
      })
    } catch (err) {
      next(err)
    }
  }

  static async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({
          success: false,
          error: { code: 'UNAUTHORIZED', message: 'Not authenticated' }
        })
      }

      const user = await AuthService.getMe(userId)
      res.json({
        success: true,
        data: user
      })
    } catch (err) {
      next(err)
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const token = req.cookies?.venuvia_token || req.headers.authorization?.replace('Bearer ', '')
      await AuthService.logout(token)

      res.clearCookie('venuvia_token')
      res.json({
        success: true,
        data: { message: 'Logged out successfully' }
      })
    } catch (err) {
      next(err)
    }
  }

  static async getStats(_req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await AuthService.getStats()
      res.json({
        success: true,
        data: stats
      })
    } catch (err) {
      next(err)
    }
  }
}
