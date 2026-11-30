import { Router, Request, Response } from 'express'
import { createProxyMiddleware } from 'http-proxy-middleware'
import { config } from '../config'
import { requireAuth, requireRole } from '../middleware/auth'

export const proxyRouter = Router()

/**
 * Helper to build proxy options with user header propagation
 */
function createServiceProxy(target: string) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      proxyReq: (proxyReq, req: any) => {
        if (req.user) {
          proxyReq.setHeader('x-user-id', req.user.id)
          proxyReq.setHeader('x-user-role', req.user.role)
          proxyReq.setHeader('x-user-email', req.user.email)
        }
      },
      error: (err, _req, res: any) => {
        if (!res.headersSent) {
          res.status(502).json({
            success: false,
            error: {
              code: 'BAD_GATEWAY',
              message: `Downstream service connection failed at ${target}`,
              details: err.message
            }
          })
        }
      }
    }
  })
}

// 1. Auth Service Routes (/api/auth/*)
proxyRouter.use('/auth', createServiceProxy(config.services.auth))

// 2. User Service Routes (/api/users/*)
proxyRouter.use('/users', createServiceProxy(config.services.user))

// 3. Event Service Routes (/api/events/*)
proxyRouter.use('/events', createServiceProxy(config.services.event))

// 4. Booking Service Routes (/api/orders/*, /api/tickets/*, /api/bookings/*)
proxyRouter.use('/orders', createServiceProxy(config.services.booking))
proxyRouter.use('/tickets', createServiceProxy(config.services.booking))
proxyRouter.use('/bookings', createServiceProxy(config.services.booking))

// 5. Organizer Service Routes (/api/organizer/*)
proxyRouter.use('/organizer', createServiceProxy(config.services.organizer))

// 6. Notification Service Routes (/api/notifications/*)
proxyRouter.use('/notifications', createServiceProxy(config.services.notification))

// 7. Aggregated Admin Routes (/api/admin/*)
proxyRouter.get('/admin/stats', requireAuth, requireRole('ADMIN'), async (_req: Request, res: Response) => {
  try {
    const [eventStatsRes, bookingStatsRes, authStatsRes] = await Promise.allSettled([
      fetch(`${config.services.event}/internal/stats`),
      fetch(`${config.services.booking}/internal/orders/stats`),
      fetch(`${config.services.auth}/internal/stats`)
    ])

    const eventStats: any = eventStatsRes.status === 'fulfilled' && eventStatsRes.value.ok ? await eventStatsRes.value.json() : { totalEvents: 0 }
    const bookingStats: any = bookingStatsRes.status === 'fulfilled' && bookingStatsRes.value.ok ? await bookingStatsRes.value.json() : { totalOrders: 0, totalRevenue: 0, totalTicketsSold: 0 }
    const authStats: any = authStatsRes.status === 'fulfilled' && authStatsRes.value.ok ? await authStatsRes.value.json() : { totalUsers: 0, totalOrganizers: 0 }

    const grossVolume = bookingStats.data?.totalRevenue || 0
    const platformRevenue = Math.round(grossVolume * 0.05 * 100) / 100

    res.json({
      success: true,
      data: {
        totalUsers: authStats.data?.totalUsers || 0,
        totalOrganizers: authStats.data?.totalOrganizers || 0,
        totalEvents: eventStats.data?.totalEvents || 0,
        totalTicketsSold: bookingStats.data?.totalTicketsSold || 0,
        totalGrossVolume: grossVolume,
        platformRevenue
      }
    })
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: {
        code: 'ADMIN_AGGREGATION_FAILED',
        message: err.message
      }
    })
  }
})
