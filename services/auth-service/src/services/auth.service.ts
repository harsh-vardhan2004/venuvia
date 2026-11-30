import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../prisma'
import { config } from '../config'
import { eventBus } from '../eventBus'
import { RegisterInput, LoginInput, SystemEventTopic, UserRole } from '@venuvia/shared'

export class AuthService {
  static async register(input: RegisterInput, ipAddress?: string, userAgent?: string) {
    const existing = await prisma.userCredential.findUnique({
      where: { email: input.email }
    })

    if (existing) {
      const error: any = new Error('An account with this email already exists')
      error.statusCode = 409
      error.code = 'EMAIL_EXISTS'
      throw error
    }

    const passwordHash = await bcrypt.hash(input.password, 10)

    const user = await prisma.userCredential.create({
      data: {
        email: input.email,
        passwordHash,
        name: input.name,
        role: input.role || UserRole.ATTENDEE,
        phone: input.phone,
        isEmailVerified: true
      }
    })

    // Record audit
    await prisma.authAuditLog.create({
      data: {
        userId: user.id,
        action: 'REGISTER',
        ipAddress,
        userAgent
      }
    })

    // Notify User Service and Notification Service asynchronously via EventBus
    await eventBus.publish(SystemEventTopic.USER_REGISTERED, {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      organizationName: input.organizationName,
      timestamp: new Date().toISOString()
    })

    // Also notify User Service directly via synchronous REST for instant profile availability
    try {
      await fetch(`${config.userServiceUrl}/internal/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.name,
          phone: user.phone
        })
      })
    } catch {
      // User Service will pick up from EventBus if momentarily unavailable
    }

    const token = this.generateToken(user)

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isEmailVerified: user.isEmailVerified
      },
      token
    }
  }

  static async login(input: LoginInput, ipAddress?: string, userAgent?: string) {
    const user = await prisma.userCredential.findUnique({
      where: { email: input.email }
    })

    if (!user) {
      const error: any = new Error('Invalid email or password')
      error.statusCode = 401
      error.code = 'INVALID_CREDENTIALS'
      throw error
    }

    if (user.isSuspended) {
      const error: any = new Error('Your account has been suspended. Please contact platform support.')
      error.statusCode = 403
      error.code = 'ACCOUNT_SUSPENDED'
      throw error
    }

    const isMatch = await bcrypt.compare(input.password, user.passwordHash)
    if (!isMatch) {
      const error: any = new Error('Invalid email or password')
      error.statusCode = 401
      error.code = 'INVALID_CREDENTIALS'
      throw error
    }

    const token = this.generateToken(user)

    // Record Session and Audit
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        ipAddress,
        userAgent,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    })

    await prisma.authAuditLog.create({
      data: {
        userId: user.id,
        action: 'LOGIN',
        ipAddress,
        userAgent
      }
    })

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        isEmailVerified: user.isEmailVerified
      },
      token
    }
  }

  static async getMe(userId: string) {
    const user = await prisma.userCredential.findUnique({
      where: { id: userId }
    })

    if (!user) {
      const error: any = new Error('User not found')
      error.statusCode = 404
      error.code = 'USER_NOT_FOUND'
      throw error
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      isEmailVerified: user.isEmailVerified,
      createdAt: user.createdAt
    }
  }

  static async logout(token?: string) {
    if (token) {
      await prisma.session.deleteMany({
        where: { token }
      }).catch(() => null)
    }
    return { success: true }
  }

  static async getStats() {
    const [totalUsers, totalOrganizers] = await Promise.all([
      prisma.userCredential.count(),
      prisma.userCredential.count({ where: { role: 'ORGANIZER' } })
    ])
    return { totalUsers, totalOrganizers }
  }

  private static generateToken(user: { id: string; email: string; role: string; name: string }) {
    return jwt.sign(
      {
        id: user.id,
        userId: user.id,
        email: user.email,
        role: user.role,
        name: user.name
      },
      config.jwtSecret,
      { expiresIn: '7d' }
    )
  }
}
