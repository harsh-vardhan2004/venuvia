import { Router } from 'express'
import { BookingController } from '../controllers/booking.controller'

export const bookingRouter = Router()

// Orders
bookingRouter.post(['/orders', '/'], BookingController.createOrder)
bookingRouter.post(['/orders/verify-payment', '/verify-payment'], BookingController.verifyPayment)
bookingRouter.post(['/orders/apply-promo', '/apply-promo'], BookingController.applyPromo)
bookingRouter.get(['/orders/my-orders', '/my-orders'], BookingController.getMyOrders)
bookingRouter.get(['/orders/:id', '/:id'], BookingController.getOrderById)
bookingRouter.post(['/orders/:id/cancel', '/:id/cancel'], BookingController.cancelOrder)

// Tickets
bookingRouter.get(['/tickets/my-tickets', '/my-tickets'], BookingController.getMyTickets)
bookingRouter.post(['/tickets/check-in', '/check-in'], BookingController.checkInTicket)

// Inter-service endpoints
bookingRouter.get('/internal/orders/stats', BookingController.getOrdersStats)
bookingRouter.get('/internal/orders/attendees/:eventId', BookingController.getEventAttendees)
