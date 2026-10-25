import { Router } from 'express'
import authRoutes from './auth.routes'
import eventRoutes from './event.routes'
import orderRoutes from './order.routes'
import ticketRoutes from './ticket.routes'
import organizerRoutes from './organizer.routes'
import adminRoutes from './admin.routes'

const router = Router()

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Venuvia API',
    version: '1.0.0',
    uptime: process.uptime()
  })
})

// Sub-routers
router.use('/auth', authRoutes)
router.use('/events', eventRoutes)
router.use('/orders', orderRoutes)
router.use('/tickets', ticketRoutes)
router.use('/organizer', organizerRoutes)
router.use('/admin', adminRoutes)

export default router
