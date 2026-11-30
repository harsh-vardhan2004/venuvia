import { Request, Response, NextFunction } from 'express'
import { BookingService } from '../services/booking.service'
import { CreateOrderSchema } from '@venuvia/shared'

export class BookingController {
  static async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      const validated = CreateOrderSchema.parse(req.body)
      const order = await BookingService.createOrder(userId, validated)
      res.status(201).json({ success: true, data: order })
    } catch (err) {
      next(err)
    }
  }

  static async verifyPayment(req: Request, res: Response, next: NextFunction) {
    try {
      const { orderId, razorpayPaymentId } = req.body
      const order = await BookingService.verifyPayment(orderId, razorpayPaymentId)
      res.json({ success: true, data: order })
    } catch (err) {
      next(err)
    }
  }

  static async applyPromo(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventId, code } = req.body
      const promo = await BookingService.applyPromo(eventId, code)
      res.json({ success: true, data: promo })
    } catch (err) {
      next(err)
    }
  }

  static async getMyOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const orders = await BookingService.getMyOrders(userId)
      res.json({ success: true, data: orders })
    } catch (err) {
      next(err)
    }
  }

  static async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      const order = await BookingService.getOrderById(req.params.id, userId)
      res.json({ success: true, data: order })
    } catch (err) {
      next(err)
    }
  }

  static async cancelOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const result = await BookingService.cancelOrder(req.params.id, userId)
      res.json({ success: true, data: result })
    } catch (err) {
      next(err)
    }
  }

  static async getMyTickets(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = (req.headers['x-user-id'] as string) || (req as any).user?.id
      if (!userId) {
        return res.status(401).json({ success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } })
      }
      const tickets = await BookingService.getMyTickets(userId)
      res.json({ success: true, data: tickets })
    } catch (err) {
      next(err)
    }
  }

  static async checkInTicket(req: Request, res: Response, next: NextFunction) {
    try {
      const { ticketNumber, eventId } = req.body
      const result = await BookingService.checkInTicket(ticketNumber, eventId)
      res.json(result)
    } catch (err) {
      next(err)
    }
  }

  static async getOrdersStats(req: Request, res: Response, next: NextFunction) {
    try {
      const organizerId = req.query.organizerId as string | undefined
      const stats = await BookingService.getOrdersStats(organizerId)
      res.json({ success: true, data: stats })
    } catch (err) {
      next(err)
    }
  }

  static async getEventAttendees(req: Request, res: Response, next: NextFunction) {
    try {
      const { eventId } = req.params
      const attendees = await BookingService.getEventAttendees(eventId)
      res.json({ success: true, data: attendees })
    } catch (err) {
      next(err)
    }
  }
}
