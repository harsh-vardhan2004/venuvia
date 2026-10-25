import { Request, Response, NextFunction } from 'express'
import { TicketService } from '../services/ticket.service'

export class TicketController {
  static async getMyTickets(req: Request, res: Response, next: NextFunction) {
    try {
      const tickets = await TicketService.getUserTickets(req.user!.id)
      return res.status(200).json({
        success: true,
        data: tickets
      })
    } catch (error) {
      next(error)
    }
  }

  static async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const ticket = await TicketService.getTicketById(req.params.id, req.user?.id, req.user?.role)
      return res.status(200).json({
        success: true,
        data: ticket
      })
    } catch (error) {
      next(error)
    }
  }

  static async checkIn(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await TicketService.verifyAndCheckInTicket(
        req.user!.id,
        req.body.ticketNumber,
        req.body.eventId
      )
      return res.status(200).json(result)
    } catch (error) {
      next(error)
    }
  }
}
