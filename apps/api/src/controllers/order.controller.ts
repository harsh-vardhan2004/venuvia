import { Request, Response, NextFunction } from 'express'
import { OrderService } from '../services/order.service'

export class OrderController {
  static async create(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await OrderService.createOrder(req.user?.id, req.body)
      return res.status(201).json({
        success: true,
        message: 'Order created successfully',
        data: order
      })
    } catch (error) {
      next(error)
    }
  }

  static async verifyPayment(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await OrderService.verifyPayment(req.user?.id, req.body.orderId, req.body)
      return res.status(200).json({
        success: true,
        message: 'Payment confirmed successfully',
        data: order
      })
    } catch (error) {
      next(error)
    }
  }

  static async getMyOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const orders = await OrderService.getUserOrders(req.user!.id)
      return res.status(200).json({
        success: true,
        data: orders
      })
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await OrderService.getOrderById(req.params.id, req.user?.id, req.user?.role)
      return res.status(200).json({
        success: true,
        data: order
      })
    } catch (error) {
      next(error)
    }
  }

  static async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await OrderService.cancelOrder(req.params.id, req.user!.id)
      return res.status(200).json({
        success: true,
        ...result
      })
    } catch (error) {
      next(error)
    }
  }

  static async applyPromo(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await OrderService.applyPromoCode(req.body.eventId, req.body.code)
      return res.status(200).json({
        success: true,
        data: result
      })
    } catch (error) {
      next(error)
    }
  }
}
