import { Router } from 'express'
import { AdminController } from '../controllers/admin.controller'
import { authenticate, requireRole } from '../middleware/auth'
import { UserRole } from '@venuvia/shared'

import discoveryRoutes from '../modules/discovery/discovery.routes'

const router = Router()

// All routes strictly require ADMIN role
router.use(authenticate, requireRole(UserRole.ADMIN))

router.get('/stats', AdminController.getStats)
router.get('/users', AdminController.listUsers)
router.post('/users/:id/toggle-suspension', AdminController.toggleSuspension)
router.patch('/events/:id/moderate', AdminController.moderateEvent)
router.get('/audit-logs', AdminController.listLogs)

// AI Event Discovery Sub-Router
router.use('/ai-discovery', discoveryRoutes)

export default router

