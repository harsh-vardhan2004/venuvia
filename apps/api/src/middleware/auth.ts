import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config'
import { prisma } from '../prisma'
import { AppError } from './error'
import { UserRole } from '@venuvia/shared'

export interface AuthUser {
  id: string
  email: string
  role: UserRole
  name: string
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
    }
  }
}

export async function authenticate(req: Request, res: Response, next: NextFunction) {
  try {
    let token: string | undefined

    // 1. Check Authorization Bearer header
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    } else if (req.cookies && req.cookies.token) {
      // 2. Check HttpOnly cookie
      token = req.cookies.token
    }

    if (!token) {
      return next(new AppError('Authentication required. Please log in.', 401, 'UNAUTHORIZED'))
    }

    // Verify JWT
    const decoded = jwt.verify(token, config.jwt.secret) as { id: string; email: string; role: UserRole }

    // Fetch user from DB to ensure account is still active & not suspended
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true, name: true, isSuspended: true }
    })

    if (!user) {
      return next(new AppError('User account not found.', 401, 'USER_NOT_FOUND'))
    }

    if (user.isSuspended) {
      return next(new AppError('Your account has been suspended. Please contact support.', 403, 'ACCOUNT_SUSPENDED'))
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role as UserRole,
      name: user.name
    }

    next()
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError('Session expired. Please log in again.', 401, 'TOKEN_EXPIRED'))
    }
    return next(new AppError('Invalid authentication token.', 401, 'INVALID_TOKEN'))
  }
}

// Optional authentication - doesn't reject if unauthenticated
export async function optionalAuth(req: Request, res: Response, next: NextFunction) {
  try {
    let token: string | undefined
    const authHeader = req.headers.authorization
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token
    }

    if (!token) {
      return next()
    }

    const decoded = jwt.verify(token, config.jwt.secret) as { id: string; email: string; role: UserRole }
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true, name: true, isSuspended: true }
    })

    if (user && !user.isSuspended) {
      req.user = {
        id: user.id,
        email: user.email,
        role: user.role as UserRole,
        name: user.name
      }
    }

    next()
  } catch {
    next()
  }
}

export function requireRole(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError('Authentication required.', 401, 'UNAUTHORIZED'))
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to access this resource.', 403, 'FORBIDDEN'))
    }

    next()
  }
}
