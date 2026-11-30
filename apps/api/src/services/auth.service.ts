import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../prisma'
import { config } from '../config'
import { AppError } from '../middleware/error'
import { RegisterInput, LoginInput, UserRole } from '@venuvia/shared'

export class AuthService {
  static async register(input: RegisterInput) {
    // Check if user already exists
    const existing = await prisma.user.findUnique({
      where: { email: input.email }
    })

    if (existing) {
      throw new AppError('An account with this email already exists', 409, 'EMAIL_EXISTS')
    }

    const passwordHash = await bcrypt.hash(input.password, 10)

    const user = await prisma.user.create({
      data: {
        email: input.email,
        passwordHash,
        name: input.name,
        role: input.role,
        phone: input.phone,
        isEmailVerified: true // Set to true for smooth local dev / testing
      }
    })

    // If registered as organizer, automatically create an organizer profile
    let organizerProfile = null
    if (input.role === UserRole.ORGANIZER) {
      const orgName = input.organizationName || `${input.name}'s Events`
      const slug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(1000 + Math.random() * 9000)
      
      organizerProfile = await prisma.organizerProfile.create({
        data: {
          ownerId: user.id,
          name: orgName,
          slug,
          description: `Events organized by ${input.name}`,
          isVerified: true,
          members: {
            create: {
              userId: user.id,
              role: 'OWNER'
            }
          }
        }
      })
    }

    const token = this.generateToken(user.id, user.email, user.role as UserRole)

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        organizerProfile: organizerProfile ? {
          id: organizerProfile.id,
          name: organizerProfile.name,
          slug: organizerProfile.slug
        } : null
      },
      token
    }
  }

  static async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      include: {
        ownedOrganizers: true
      }
    })

    if (!user) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS')
    }

    if (user.isSuspended) {
      throw new AppError('This account has been suspended. Please contact administration.', 403, 'ACCOUNT_SUSPENDED')
    }

    const isValidPassword = await bcrypt.compare(input.password, user.passwordHash)
    if (!isValidPassword) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS')
    }

    const token = this.generateToken(user.id, user.email, user.role as UserRole)

    // Create session record for tracking
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt
      }
    }).catch(() => {}) // non-blocking

    const organizerProfile = user.ownedOrganizers[0] || null

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatarUrl: user.avatarUrl,
        organizerProfile: organizerProfile ? {
          id: organizerProfile.id,
          name: organizerProfile.name,
          slug: organizerProfile.slug
        } : null
      },
      token
    }
  }

  static async me(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        ownedOrganizers: true,
        _count: {
          select: {
            orders: true,
            savedEvents: true,
            follows: true
          }
        }
      }
    })

    if (!user) {
      throw new AppError('User not found', 404, 'USER_NOT_FOUND')
    }

    const organizerProfile = user.ownedOrganizers[0] || null

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      isEmailVerified: user.isEmailVerified,
      organizerProfile: organizerProfile ? {
        id: organizerProfile.id,
        name: organizerProfile.name,
        slug: organizerProfile.slug,
        isVerified: organizerProfile.isVerified
      } : null,
      stats: {
        ordersCount: user._count.orders,
        savedEventsCount: user._count.savedEvents,
        followingCount: user._count.follows
      }
    }
  }

  static async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      // Return success anyway for security timing protection
      return { message: 'If that email exists in our system, a password reset link has been dispatched.' }
    }

    // In a real email flow this sends an email with a secure token.
    // For local dev, we generate the token and log it.
    const resetToken = jwt.sign({ id: user.id, purpose: 'reset-password' }, config.jwt.secret, { expiresIn: '1h' })
    console.log(`[PASSWORD_RESET_TOKEN for ${email}]: ${resetToken}`)

    return {
      message: 'Password reset link sent to your email address.',
      devToken: config.env === 'development' ? resetToken : undefined
    }
  }

  static async resetPassword(token: string, newPassword: string) {
    try {
      const decoded = jwt.verify(token, config.jwt.secret) as { id: string; purpose?: string }
      if (decoded.purpose !== 'reset-password') {
        throw new AppError('Invalid reset token', 400, 'INVALID_TOKEN')
      }

      const passwordHash = await bcrypt.hash(newPassword, 10)
      await prisma.user.update({
        where: { id: decoded.id },
        data: { passwordHash }
      })

      return { message: 'Password updated successfully. You can now log in.' }
    } catch {
      throw new AppError('Invalid or expired reset token', 400, 'TOKEN_EXPIRED')
    }
  }

  static async googleLogin(input: { email?: string; name?: string; avatarUrl?: string; googleId?: string; credential?: string }) {
    let email = input.email
    let name = input.name
    let avatarUrl = input.avatarUrl

    // If Google ID token credential was provided by Google Identity Services, decode it
    if (input.credential) {
      try {
        const decoded = jwt.decode(input.credential) as any
        if (decoded?.email) {
          email = decoded.email
          name = decoded.name || name || decoded.email.split('@')[0]
          avatarUrl = decoded.picture || avatarUrl
        }
      } catch (err) {
        console.warn('Failed to parse Google JWT credential:', err)
      }
    }

    if (!email) {
      throw new AppError('Email is required for Google Sign-In', 400, 'BAD_REQUEST')
    }

    const normalizedEmail = email.toLowerCase().trim()
    let user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      include: {
        ownedOrganizers: true
      }
    })

    if (!user) {
      const dummyPassword = await bcrypt.hash(`google_${Date.now()}_${Math.random()}`, 10)
      user = await prisma.user.create({
        data: {
          email: normalizedEmail,
          passwordHash: dummyPassword,
          name: name || normalizedEmail.split('@')[0],
          avatarUrl: avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
          role: UserRole.ATTENDEE,
          isEmailVerified: true
        },
        include: {
          ownedOrganizers: true
        }
      })
    } else if (user.isSuspended) {
      throw new AppError('This account has been suspended. Please contact administration.', 403, 'ACCOUNT_SUSPENDED')
    } else if (avatarUrl && !user.avatarUrl) {
      await prisma.user.update({
        where: { id: user.id },
        data: { avatarUrl }
      }).catch(() => {})
    }

    const token = this.generateToken(user.id, user.email, user.role as UserRole)

    // Create session record for tracking
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt
      }
    }).catch(() => {})

    const organizerProfile = user.ownedOrganizers?.[0] || null

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        avatarUrl: user.avatarUrl,
        organizerProfile: organizerProfile ? {
          id: organizerProfile.id,
          name: organizerProfile.name,
          slug: organizerProfile.slug
        } : null
      },
      token
    }
  }

  private static generateToken(id: string, email: string, role: UserRole): string {
    return jwt.sign(
      { id, email, role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn as any }
    )
  }
}
