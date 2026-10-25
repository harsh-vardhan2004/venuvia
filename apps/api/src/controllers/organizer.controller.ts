import { Request, Response, NextFunction } from 'express'
import { OrganizerService } from '../services/organizer.service'
import { AppError } from '../middleware/error'

export class OrganizerController {
  private static async getOrganizerId(userId: string) {
    const org = await OrganizerService.getOrganizerForUser(userId)
    if (!org) {
      throw new AppError('Organizer profile not found for this user account', 404, 'ORGANIZER_NOT_FOUND')
    }
    return org.id
  }

  static async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const stats = await OrganizerService.getDashboardStats(orgId)
      return res.status(200).json({
        success: true,
        data: stats
      })
    } catch (error) {
      next(error)
    }
  }

  static async getEvents(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const events = await OrganizerService.getOrganizerEvents(orgId)
      return res.status(200).json({
        success: true,
        data: events
      })
    } catch (error) {
      next(error)
    }
  }

  static async getAttendees(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const attendees = await OrganizerService.getEventAttendees(
        req.params.eventId,
        orgId,
        req.query.q as string,
        req.query.status as string
      )
      return res.status(200).json({
        success: true,
        data: attendees
      })
    } catch (error) {
      next(error)
    }
  }

  static async createPromo(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const promo = await OrganizerService.createPromoCode(orgId, req.body)
      return res.status(201).json({
        success: true,
        message: 'Promotional code created successfully',
        data: promo
      })
    } catch (error) {
      next(error)
    }
  }

  static async getPromos(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const promos = await OrganizerService.getPromoCodes(orgId)
      return res.status(200).json({
        success: true,
        data: promos
      })
    } catch (error) {
      next(error)
    }
  }

  static async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const orgId = await OrganizerController.getOrganizerId(req.user!.id)
      const updated = await OrganizerService.updateProfile(orgId, req.body)
      return res.status(200).json({
        success: true,
        message: 'Organizer profile updated successfully',
        data: updated
      })
    } catch (error) {
      next(error)
    }
  }
}
