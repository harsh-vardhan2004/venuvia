import { Router } from 'express'
import { OrderController } from '../controllers/order.controller'
import { authenticate, optionalAuth } from '../middleware/auth'
import { validateBody } from '../middleware/validate'
import {
  CreateOrderSchema,
  VerifyPaymentSchema,
  ApplyPromoCodeSchema
} from '@venuvia/shared'

const router = Router()

// Order creation supports both guest checkout and logged-in user checkout
router.post('/', optionalAuth, validateBody(CreateOrderSchema), OrderController.create)

// Payment verification
router.post('/verify-payment', optionalAuth, validateBody(VerifyPaymentSchema), OrderController.verifyPayment)

// Validate promo code
router.post('/apply-promo', validateBody(ApplyPromoCodeSchema), OrderController.applyPromo)

// User order history and management
router.get('/my-orders', authenticate, OrderController.getMyOrders)
router.get('/:id', optionalAuth, OrderController.getById)
router.post('/:id/cancel', authenticate, OrderController.cancel)

export default router
