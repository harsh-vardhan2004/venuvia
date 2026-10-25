import { prisma } from '../prisma'
import { AppError } from '../middleware/error'
import { EventStatus, OrderStatus, UserRole } from '@venuvia/shared'

export class AdminService {
  static async getPlatformStats() {
    const [
      totalUsers,
      totalOrganizers,
      totalEvents,
      completedOrders,
      totalTicketsSold
    ] = await Promise.all([
      prisma.user.count(),
      prisma.organizerProfile.count(),
      prisma.event.count(),
      prisma.order.findMany({
        where: { status: OrderStatus.COMPLETED },
        select: { totalAmount: true }
      }),
      prisma.ticket.count({
        where: { status: { not: 'CANCELLED' } }
      })
    ])

    const totalGrossVolume = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0)
    const platformRevenue = Math.round(totalGrossVolume * 0.05 * 100) / 100

    return {
      totalUsers,
      totalOrganizers,
      totalEvents,
      totalOrdersCount: completedOrders.length,
      totalTicketsSold,
      totalGrossVolume: Math.round(totalGrossVolume * 100) / 100,
      platformRevenue
    }
  }

  static async listUsers(page = 1, limit = 20, role?: UserRole, search?: string) {
    const skip = (page - 1) * limit
    const where: any = {}

    if (role) {
      where.role = role
    }

    if (search && search.trim()) {
      const q = search.trim()
      where.OR = [
        { name: { contains: q } },
        { email: { contains: q } }
      ]
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isEmailVerified: true,
          isSuspended: true,
          createdAt: true,
          _count: {
            select: {
              orders: true,
              ownedOrganizers: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.user.count({ where })
    ])

    return {
      items: users.map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        isEmailVerified: u.isEmailVerified,
        isSuspended: u.isSuspended,
        createdAt: u.createdAt.toISOString(),
        ordersCount: u._count.orders,
        organizersCount: u._count.ownedOrganizers
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  }

  static async toggleUserSuspension(userId: string, adminUserId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) throw new AppError('User not found', 404, 'USER_NOT_FOUND')

    if (user.role === 'ADMIN') {
      throw new AppError('Cannot suspend an administrator account', 400, 'CANNOT_SUSPEND_ADMIN')
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: { isSuspended: !user.isSuspended }
    })

    // Log action to AuditLog
    await prisma.auditLog.create({
      data: {
        userId: adminUserId,
        action: updated.isSuspended ? 'SUSPEND_USER' : 'UNSUSPEND_USER',
        resource: 'USER',
        resourceId: userId,
        details: `User ${user.email} was ${updated.isSuspended ? 'suspended' : 'restored'}`
      }
    })

    return {
      id: updated.id,
      email: updated.email,
      isSuspended: updated.isSuspended,
      message: `User account has been ${updated.isSuspended ? 'suspended' : 'restored'}`
    }
  }

  static async moderateEvent(
    eventId: string,
    action: { status?: EventStatus; isFeatured?: boolean },
    adminUserId: string
  ) {
    const event = await prisma.event.findUnique({ where: { id: eventId } })
    if (!event) throw new AppError('Event not found', 404, 'EVENT_NOT_FOUND')

    const data: any = {}
    if (action.status) data.status = action.status
    if (action.isFeatured !== undefined) data.isFeatured = action.isFeatured

    const updated = await prisma.event.update({
      where: { id: eventId },
      data
    })

    await prisma.auditLog.create({
      data: {
        userId: adminUserId,
        action: 'MODERATE_EVENT',
        resource: 'EVENT',
        resourceId: eventId,
        details: `Event ${event.title} updated with status: ${data.status || event.status}, featured: ${data.isFeatured !== undefined ? data.isFeatured : event.isFeatured}`
      }
    })

    return updated
  }

  static async listAuditLogs(limit = 50) {
    return prisma.auditLog.findMany({
      take: limit,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
  }
}
