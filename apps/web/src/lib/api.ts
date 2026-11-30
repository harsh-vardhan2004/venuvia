import axios from 'axios'
import type {
  EventListItem,
  EventDetail,
  PaginatedResponse,
  EventQueryInput,
  CreateEventInput,
  UpdateEventInput,
  CreateOrderInput,
  OrderSummary,
  TicketSummary,
  OrganizerStats,
  RegisterInput,
  LoginInput,
  DiscoveredEventItem,
  DiscoveryJobStatus,
  DiscoverySourceInfo,
  StartDiscoveryInput,
  UpdateDiscoveredEventInput
} from '@venuvia/shared'

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Attach token from localStorage if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('venuvia_token')
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth API
export const authApi = {
  async register(data: RegisterInput) {
    const res = await api.post('/auth/register', data)
    return res.data
  },
  async login(data: LoginInput) {
    const res = await api.post('/auth/login', data)
    return res.data
  },
  async loginWithGoogle(data: { email: string; name: string; avatarUrl?: string; googleId?: string; credential?: string }) {
    const res = await api.post('/auth/google', data)
    return res.data
  },
  async getMe() {
    const res = await api.get('/auth/me')
    return res.data.data
  },
  async logout() {
    const res = await api.post('/auth/logout')
    return res.data
  },
  async forgotPassword(email: string) {
    const res = await api.post('/auth/forgot-password', { email })
    return res.data
  },
  async resetPassword(token: string, newPassword: string) {
    const res = await api.post('/auth/reset-password', { token, newPassword })
    return res.data
  }
}

// Events API
export const eventsApi = {
  async list(params?: Partial<EventQueryInput>): Promise<PaginatedResponse<EventListItem>> {
    const res = await api.get('/events', { params })
    return res.data.data
  },
  async getById(idOrSlug: string): Promise<EventDetail> {
    const res = await api.get(`/events/${idOrSlug}`)
    return res.data.data
  },
  async getCategories() {
    const res = await api.get('/events/categories')
    return res.data.data
  },
  async toggleSave(id: string): Promise<{ isSaved: boolean }> {
    const res = await api.post(`/events/${id}/save`)
    return res.data.data
  },
  async getSaved(): Promise<EventListItem[]> {
    const res = await api.get('/events/saved')
    return res.data.data
  },
  async create(data: CreateEventInput) {
    const res = await api.post('/events', data)
    return res.data.data
  },
  async update(id: string, data: UpdateEventInput) {
    const res = await api.put(`/events/${id}`, data)
    return res.data.data
  },
  async publish(id: string) {
    const res = await api.post(`/events/${id}/publish`)
    return res.data.data
  },
  async unpublish(id: string) {
    const res = await api.post(`/events/${id}/unpublish`)
    return res.data.data
  }
}

// Orders & Checkout API
export const ordersApi = {
  async create(data: CreateOrderInput): Promise<OrderSummary> {
    const res = await api.post('/orders', data)
    return res.data.data
  },
  async verifyPayment(orderId: string, razorpayPaymentId?: string, razorpaySignature?: string): Promise<OrderSummary> {
    const res = await api.post('/orders/verify-payment', {
      orderId,
      razorpayPaymentId,
      razorpaySignature
    })
    return res.data.data
  },
  async applyPromo(eventId: string, code: string) {
    const res = await api.post('/orders/apply-promo', { eventId, code })
    return res.data.data
  },
  async getMyOrders(): Promise<OrderSummary[]> {
    const res = await api.get('/orders/my-orders')
    return res.data.data
  },
  async getById(id: string): Promise<OrderSummary> {
    const res = await api.get(`/orders/${id}`)
    return res.data.data
  },
  async cancel(id: string) {
    const res = await api.post(`/orders/${id}/cancel`)
    return res.data
  }
}

// Tickets API
export const ticketsApi = {
  async getMyTickets(): Promise<TicketSummary[]> {
    const res = await api.get('/tickets/my-tickets')
    return res.data.data
  },
  async getById(id: string): Promise<TicketSummary> {
    const res = await api.get(`/tickets/${id}`)
    return res.data.data
  },
  async checkIn(ticketNumber: string, eventId?: string) {
    const res = await api.post('/tickets/check-in', { ticketNumber, eventId })
    return res.data
  }
}

// Organizer API
export const organizerApi = {
  async getStats(): Promise<OrganizerStats> {
    const res = await api.get('/organizer/stats')
    return res.data.data
  },
  async getEvents() {
    const res = await api.get('/organizer/events')
    return res.data.data
  },
  async getAttendees(eventId: string, q?: string, status?: string) {
    const res = await api.get(`/organizer/events/${eventId}/attendees`, { params: { q, status } })
    return res.data.data
  },
  async getPromos() {
    const res = await api.get('/organizer/promos')
    return res.data.data
  },
  async createPromo(data: any) {
    const res = await api.post('/organizer/promos', data)
    return res.data.data
  },
  async updateProfile(data: any) {
    const res = await api.put('/organizer/profile', data)
    return res.data.data
  }
}

// Admin API
export const adminApi = {
  async getStats() {
    const res = await api.get('/admin/stats')
    return res.data.data
  },
  async listUsers(params?: { page?: number; limit?: number; role?: string; q?: string }) {
    const res = await api.get('/admin/users', { params })
    return res.data.data
  },
  async toggleSuspension(id: string) {
    const res = await api.post(`/admin/users/${id}/toggle-suspension`)
    return res.data.data
  },
  async moderateEvent(id: string, data: { status?: string; isFeatured?: boolean }) {
    const res = await api.patch(`/admin/events/${id}/moderate`, data)
    return res.data.data
  },
  async getAuditLogs() {
    const res = await api.get('/admin/audit-logs')
    return res.data.data
  }
}

// AI Event Discovery API
export const aiDiscoveryApi = {
  async start(data?: StartDiscoveryInput) {
    const res = await api.post('/admin/ai-discovery/start', data)
    return res.data
  },
  async getStatus(): Promise<DiscoveryJobStatus> {
    const res = await api.get('/admin/ai-discovery/status')
    return res.data.data
  },
  async getSources(): Promise<DiscoverySourceInfo[]> {
    const res = await api.get('/admin/ai-discovery/sources')
    return res.data.data
  },
  async listEvents(params?: { status?: string; city?: string; q?: string; page?: number; limit?: number }) {
    const res = await api.get('/admin/ai-discovery/events', { params })
    return res.data.data
  },
  async getEventById(id: string): Promise<DiscoveredEventItem> {
    const res = await api.get(`/admin/ai-discovery/events/${id}`)
    return res.data.data
  },
  async updateEvent(id: string, data: UpdateDiscoveredEventInput) {
    const res = await api.patch(`/admin/ai-discovery/events/${id}`, data)
    return res.data.data
  },
  async approveEvent(id: string, reviewNotes?: string) {
    const res = await api.post(`/admin/ai-discovery/events/${id}/approve`, { reviewNotes })
    return res.data.data
  },
  async rejectEvent(id: string, reason?: string) {
    const res = await api.post(`/admin/ai-discovery/events/${id}/reject`, { reason })
    return res.data.data
  }
}

