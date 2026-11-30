import { Router } from 'express'
import { DiscoveryController } from './discovery.controller'

const router = Router()

// All discovery endpoints are mounted inside admin routes (admin authentication enforced by parent router)
router.post('/start', DiscoveryController.start)
router.get('/status', DiscoveryController.getStatus)
router.get('/sources', DiscoveryController.getSources)
router.get('/events', DiscoveryController.list)
router.get('/events/:id', DiscoveryController.getById)
router.patch('/events/:id', DiscoveryController.update)
router.post('/events/:id/approve', DiscoveryController.approve)
router.post('/events/:id/reject', DiscoveryController.reject)

export default router
