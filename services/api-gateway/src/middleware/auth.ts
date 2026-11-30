import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { config } from '../config'

export interface GatewayUser {
  id: string
  email: string
  role: string
  name?: string
}

declare global {
  namespace Express {
    interface Request {
      user?: GatewayUser
    }
  }
}

/**
 * Extracts and verifies JWT if present, propagating identity headers to downstream microservices.
 */
export function extractIdentity(req: Request, _res: Response, next: NextFunction) {
  let token: string | undefined

  const authHeader = req.headers.authorization
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7)
  } else if (req.cookies && req.cookies.venuvia_token) {
    token = req.cookies.venuvia_token
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, config.jwtSecret) as any
      req.user = {
        id: decoded.id || decoded.userId || decoded.sub,
        email: decoded.email,
        role: decoded.role,
        name: decoded.name
      }
      
      // Inject identity headers for downstream microservices
      req.headers['x-user-id'] = req.user.id
      req.headers['x-user-role'] = req.user.role
      req.headers['x-user-email'] = req.user.email
    } catch {
      // Token invalid or expired; continue as guest without identity headers
    }
  }

  next()
}

/**
 * Route guard requiring authentication
 */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Authentication required to access this resource'
      }
    })
  }
  next()
}

/**
 * Route guard requiring specific role
 */
export function requireRole(...allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      })
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to perform this action'
        }
      })
    }
    next()
  }
}
