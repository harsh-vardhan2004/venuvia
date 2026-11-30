import { Request, Response, NextFunction } from 'express'
import { AuthService } from '../services/auth.service'

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.register(req.body)
      
      // Also set secure HttpOnly cookie for web client
      res.cookie('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      })

      return res.status(201).json({
        success: true,
        message: 'Account created successfully',
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.login(req.body)

      res.cookie('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      })

      return res.status(200).json({
        success: true,
        message: 'Logged in successfully',
        data: result
      })
    } catch (error) {
      next(error)
    }
  }

  static async me(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await AuthService.me(req.user!.id)
      return res.status(200).json({
        success: true,
        data: user
      })
    } catch (error) {
      next(error)
    }
  }

  static async logout(req: Request, res: Response) {
    res.clearCookie('token')
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    })
  }

  static async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.forgotPassword(req.body.email)
      return res.status(200).json({
        success: true,
        ...result
      })
    } catch (error) {
      next(error)
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.resetPassword(req.body.token, req.body.newPassword)
      return res.status(200).json({
        success: true,
        ...result
      })
    } catch (error) {
      next(error)
    }
  }

  static async googleLogin(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AuthService.googleLogin(req.body)

      res.cookie('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
      })

      return res.status(200).json({
        success: true,
        message: 'Signed in with Google successfully',
        data: result
      })
    } catch (error) {
      next(error)
    }
  }
}
