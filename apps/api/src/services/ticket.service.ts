import { prisma } from '../prisma'
import { AppError } from '../middleware/error'
import { TicketStatus } from '@venuvia/shared'
import QRCode from 'qrcode'

export class TicketService {
  static async getUserTickets(userId: string) {
    const tickets = await prisma.ticket.findMany({
      where: {
        order: { userId }
      },
      include: {
        event: true,
        ticketType: true,
        seat: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return Promise.all(
      tickets.map(async (t) => {
        let qrCodeImage = ''
        try {
          qrCodeImage = await QRCode.toDataURL(t.ticketNumber, { margin: 1, width: 220 })
        } catch {}

        return {
          id: t.id,
          ticketNumber: t.ticketNumber,
          orderId: t.orderId,
          eventId: t.eventId,
          eventTitle: t.event.title,
          eventCity: t.event.city,
          eventStartAt: t.event.startAt.toISOString(),
          venueName: t.event.venueName,
          ticketTypeName: t.ticketType.name,
          attendeeName: t.attendeeName,
          attendeeEmail: t.attendeeEmail,
          seatLabel: t.seat ? `${t.seat.row}-${t.seat.seatNumber}` : null,
          status: t.status as TicketStatus,
          qrCodeData: t.qrCodeData,
          qrCodeImage,
          checkedInAt: t.checkedInAt ? t.checkedInAt.toISOString() : null,
          createdAt: t.createdAt.toISOString()
        }
      })
    )
  }

  static async getTicketById(ticketId: string, currentUserId?: string, userRole?: string) {
    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId },
      include: {
        order: true,
        event: {
          include: {
            organizer: {
              include: { members: true }
            }
          }
        },
        ticketType: true,
        seat: true
      }
    })

    if (!ticket) {
      throw new AppError('Ticket not found', 404, 'TICKET_NOT_FOUND')
    }

    // Permission check
    if (userRole !== 'ADMIN') {
      const isOwner = currentUserId && ticket.order.userId === currentUserId
      const isOrganizer = currentUserId && ticket.event.organizer.members.some(m => m.userId === currentUserId)
      if (!isOwner && !isOrganizer) {
        throw new AppError('You do not have permission to view this ticket', 403, 'FORBIDDEN')
      }
    }

    let qrCodeImage = ''
    try {
      qrCodeImage = await QRCode.toDataURL(ticket.ticketNumber, { margin: 1, width: 250 })
    } catch {}

    return {
      id: ticket.id,
      ticketNumber: ticket.ticketNumber,
      orderId: ticket.orderId,
      eventId: ticket.eventId,
      eventTitle: ticket.event.title,
      eventCity: ticket.event.city,
      eventStartAt: ticket.event.startAt.toISOString(),
      venueName: ticket.event.venueName,
      venueAddress: ticket.event.venueAddress,
      coverImage: ticket.event.coverImage,
      ticketTypeName: ticket.ticketType.name,
      attendeeName: ticket.attendeeName,
      attendeeEmail: ticket.attendeeEmail,
      seatLabel: ticket.seat ? `${ticket.seat.row}-${ticket.seat.seatNumber}` : null,
      status: ticket.status as TicketStatus,
      qrCodeData: ticket.qrCodeData,
      qrCodeImage,
      checkedInAt: ticket.checkedInAt ? ticket.checkedInAt.toISOString() : null
    }
  }

  static async verifyAndCheckInTicket(scannerUserId: string, ticketNumberOrPayload: string, eventId?: string) {
    let cleanTicketNumber = ticketNumberOrPayload.trim()

    // Handle if scanner read the raw JSON QR payload
    try {
      const parsed = JSON.parse(cleanTicketNumber)
      if (parsed.ticketNumber) {
        cleanTicketNumber = parsed.ticketNumber
      }
    } catch {}

    // Find ticket
    const ticket = await prisma.ticket.findUnique({
      where: { ticketNumber: cleanTicketNumber },
      include: {
        event: {
          include: {
            organizer: {
              include: { members: true }
            }
          }
        },
        ticketType: true,
        seat: true
      }
    })

    if (!ticket) {
      throw new AppError('Ticket not found. Invalid ticket identifier.', 404, 'TICKET_NOT_FOUND')
    }

    // Check if scanner has permission to check in for this event
    const isMember = ticket.event.organizer.members.some(m => m.userId === scannerUserId)
    const scanner = await prisma.user.findUnique({ where: { id: scannerUserId } })
    if (!isMember && scanner?.role !== 'ADMIN') {
      throw new AppError('You do not have staff permissions to check in attendees for this event', 403, 'FORBIDDEN')
    }

    // If check-in is restricted to a specific event
    if (eventId && ticket.eventId !== eventId) {
      throw new AppError('This ticket is for a different event', 400, 'EVENT_MISMATCH')
    }

    // Rule 14 #8: A duplicate check-in is rejected!
    if (ticket.status === TicketStatus.CHECKED_IN) {
      const formattedTime = ticket.checkedInAt ? new Date(ticket.checkedInAt).toLocaleTimeString() : 'earlier'
      throw new AppError(
        `DUPLICATE SCAN: Ticket ${ticket.ticketNumber} was already checked in at ${formattedTime}! Entry denied.`,
        409,
        'ALREADY_CHECKED_IN',
        {
          ticketNumber: ticket.ticketNumber,
          checkedInAt: ticket.checkedInAt,
          attendeeName: ticket.attendeeName
        }
      )
    }

    if (ticket.status === TicketStatus.CANCELLED || ticket.status === TicketStatus.REFUNDED) {
      throw new AppError(`Ticket is invalid. Status: ${ticket.status}`, 400, 'INVALID_TICKET_STATUS')
    }

    // Perform check-in transaction
    const now = new Date()
    const updated = await prisma.$transaction(async (tx) => {
      const t = await tx.ticket.update({
        where: { id: ticket.id },
        data: {
          status: TicketStatus.CHECKED_IN,
          checkedInAt: now,
          checkedInBy: scannerUserId
        }
      })

      await tx.checkIn.create({
        data: {
          ticketId: ticket.id,
          scannerUserId,
          scannedAt: now
        }
      })

      return t
    })

    return {
      success: true,
      message: 'Check-in confirmed! Welcome to the event.',
      ticket: {
        id: updated.id,
        ticketNumber: updated.ticketNumber,
        attendeeName: updated.attendeeName,
        attendeeEmail: updated.attendeeEmail,
        ticketTypeName: ticket.ticketType.name,
        seatLabel: ticket.seat ? `${ticket.seat.row}-${ticket.seat.seatNumber}` : null,
        status: updated.status,
        checkedInAt: now.toISOString(),
        eventTitle: ticket.event.title
      }
    }
  }
}
