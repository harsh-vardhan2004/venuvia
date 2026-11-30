import { prisma } from '../prisma'

export class NotificationService {
  static async handleUserRegistered(payload: { userId: string; email: string; name: string }) {
    console.log(`[Notification Service] 📧 Sending Welcome Email to ${payload.email}`)

    await Promise.all([
      prisma.notificationRecord.create({
        data: {
          userId: payload.userId,
          title: 'Welcome to Venuvia!',
          message: `Hello ${payload.name}, your account is ready. Discover and book top live experiences across India.`,
          type: 'WELCOME'
        }
      }),
      prisma.emailLog.create({
        data: {
          toEmail: payload.email,
          subject: 'Welcome to Venuvia — India’s Premier Event Marketplace',
          template: 'WELCOME',
          payload: JSON.stringify(payload),
          status: 'DELIVERED'
        }
      })
    ])
  }

  static async handleOrderCompleted(payload: {
    orderId: string
    orderNumber: string
    userId?: string
    attendeeEmail: string
    attendeeName: string
    totalAmount: number
    ticketCount: number
    tickets: Array<{ ticketNumber: string; ticketTypeName: string }>
  }) {
    console.log(`[Notification Service] 🎟️ Sending Ticket Confirmation Email to ${payload.attendeeEmail} for order ${payload.orderNumber}`)

    const promises: Promise<any>[] = [
      prisma.emailLog.create({
        data: {
          toEmail: payload.attendeeEmail,
          subject: `Your Tickets Are Confirmed — Order #${payload.orderNumber}`,
          template: 'BOOKING_CONFIRMATION',
          payload: JSON.stringify(payload),
          status: 'DELIVERED'
        }
      })
    ]

    if (payload.userId) {
      promises.push(
        prisma.notificationRecord.create({
          data: {
            userId: payload.userId,
            title: `Booking Confirmed — ${payload.ticketCount} Ticket(s)`,
            message: `Your booking #${payload.orderNumber} is confirmed! Your QR passes are ready in your account.`,
            type: 'BOOKING_CONFIRMATION'
          }
        })
      )
    }

    await Promise.all(promises)
  }

  static async handleTicketCheckedIn(payload: {
    ticketNumber: string
    orderId: string
    checkedInAt: string
  }) {
    console.log(`[Notification Service] ✅ Ticket ${payload.ticketNumber} verified and checked in.`)
  }

  static async getMyNotifications(userId: string) {
    return prisma.notificationRecord.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    })
  }

  static async getHistory() {
    const [notifications, emails] = await Promise.all([
      prisma.notificationRecord.findMany({
        take: 50,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.emailLog.findMany({
        take: 50,
        orderBy: { sentAt: 'desc' }
      })
    ])

    return {
      notifications,
      emails
    }
  }

  static async triggerNotification(data: {
    userId: string
    title: string
    message: string
    type?: string
  }) {
    return prisma.notificationRecord.create({
      data: {
        userId: data.userId,
        title: data.title,
        message: data.message,
        type: data.type || 'SYSTEM'
      }
    })
  }
}
