export enum SystemEventTopic {
  USER_REGISTERED = 'user.registered',
  USER_LOGGED_IN = 'user.logged_in',
  EVENT_CREATED = 'event.created',
  EVENT_PUBLISHED = 'event.published',
  ORDER_CREATED = 'order.created',
  ORDER_COMPLETED = 'order.completed',
  ORDER_CANCELLED = 'order.cancelled',
  TICKET_CHECKED_IN = 'ticket.checked_in'
}

export interface UserRegisteredEventPayload {
  userId: string
  email: string
  name: string
  role: string
  organizationName?: string
  timestamp: string
}

export interface OrderCompletedEventPayload {
  orderId: string
  orderNumber: string
  eventId: string
  userId?: string
  attendeeName: string
  attendeeEmail: string
  totalAmount: number
  ticketCount: number
  tickets: Array<{
    ticketNumber: string
    ticketTypeName: string
  }>
  timestamp: string
}

export interface TicketCheckedInEventPayload {
  ticketNumber: string
  orderId: string
  eventId: string
  checkedInAt: string
}
