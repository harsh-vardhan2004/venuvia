import {
  UserRole,
  EventStatus,
  EventFormat,
  TicketTypeCategory,
  OrderStatus,
  PaymentStatus,
  TicketStatus,
  SeatStatus,
  DiscountType
} from './enums'

export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
  error?: {
    code: string
    message: string
    details?: unknown
  }
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
  hasMore: boolean
}

export interface UserSummary {
  id: string
  name: string
  email: string
  role: UserRole
  phone?: string | null
  avatarUrl?: string | null
  createdAt: string | Date
}

export interface OrganizerSummary {
  id: string
  name: string
  slug: string
  description?: string | null
  logoUrl?: string | null
  bannerUrl?: string | null
  website?: string | null
  supportEmail?: string | null
  followerCount: number
  eventCount: number
}

export interface TicketTypeSummary {
  id: string
  name: string
  description?: string | null
  category: TicketTypeCategory
  price: number // in whole INR (e.g. 499 or 0)
  currency: string
  capacity: number
  soldCount: number
  availableCount: number
  minPerOrder: number
  maxPerOrder: number
  salesStartAt?: string | null
  salesEndAt?: string | null
  requiresSeating: boolean
  isSoldOut: boolean
}

export interface SeatSummary {
  id: string
  sectionName: string
  row: string
  seatNumber: string
  price: number
  status: SeatStatus
}

export interface EventListItem {
  id: string
  title: string
  slug: string
  shortDescription?: string | null
  category: string
  format: EventFormat
  status: EventStatus
  city: string
  venueName?: string | null
  venueAddress?: string | null
  startAt: string
  endAt: string
  coverImage: string
  lowestPrice: number
  highestPrice: number
  isFree: boolean
  isSaved?: boolean
  organizer: {
    id: string
    name: string
    logoUrl?: string | null
    description?: string | null
    slug?: string | null
  }
}

export interface EventDetail extends EventListItem {
  description: string
  onlineUrl?: string | null
  timezone: string
  galleryImages: string[]
  agenda?: string | null
  faqs: Array<{ question: string; answer: string }>
  policies?: string | null
  ticketTypes: TicketTypeSummary[]
  seats?: SeatSummary[]
  isSaved?: boolean
  totalCapacity: number
  totalSold: number
}

export interface OrderItemSummary {
  id: string
  ticketTypeId: string
  ticketTypeName: string
  unitPrice: number
  quantity: number
  subtotal: number
  seatLabel?: string | null
}

export interface OrderSummary {
  id: string
  orderNumber: string
  eventId: string
  eventTitle: string
  eventCity: string
  eventStartAt: string
  eventCoverImage: string
  status: OrderStatus
  subtotal: number
  discountAmount: number
  feeAmount: number
  totalAmount: number
  currency: string
  attendeeName: string
  attendeeEmail: string
  attendeePhone?: string | null
  items: OrderItemSummary[]
  tickets: TicketSummary[]
  createdAt: string
}

export interface TicketSummary {
  id: string
  ticketNumber: string
  orderId: string
  eventId: string
  eventTitle: string
  eventCity: string
  eventStartAt: string
  venueName?: string | null
  ticketTypeName: string
  attendeeName: string
  attendeeEmail: string
  seatLabel?: string | null
  status: TicketStatus
  qrCodeData: string
  qrCodeImage?: string | null
  checkedInAt?: string | null
}

export interface OrganizerStats {
  totalRevenue: number
  totalTicketsSold: number
  totalOrders: number
  activeEventsCount: number
  checkInRate: number
  recentOrders: Array<{
    id: string
    orderNumber: string
    eventTitle: string
    customerName: string
    amount: number
    date: string
    status: OrderStatus
  }>
  salesTimeline: Array<{
    date: string
    revenue: number
    tickets: number
  }>
}
