import React, { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { ticketsApi, ordersApi, eventsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import type { TicketSummary, OrderSummary, EventListItem } from '@venuvia/shared'
import {
  Ticket,
  Heart,
  Calendar,
  MapPin,
  Clock,
  Printer,
  XCircle,
  AlertCircle,
  QrCode,
  ShieldCheck,
  User,
  ArrowRight
} from 'lucide-react'

export const AttendeeAccountPage: React.FC = () => {
  const { user, openAuthModal } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'tickets'

  const [tickets, setTickets] = useState<TicketSummary[]>([])
  const [orders, setOrders] = useState<OrderSummary[]>([])
  const [savedEvents, setSavedEvents] = useState<EventListItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [cancelModalOrderId, setCancelModalOrderId] = useState<string | null>(null)
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  const loadData = async () => {
    if (!user) return
    setIsLoading(true)
    try {
      const [tData, oData, sData] = await Promise.all([
        ticketsApi.getMyTickets().catch(() => []),
        ordersApi.getMyOrders().catch(() => []),
        eventsApi.getSaved().catch(() => [])
      ])
      setTickets(tData)
      setOrders(oData)
      setSavedEvents(sData)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [user])

  const handleCancelOrder = async (orderId: string) => {
    try {
      await ordersApi.cancel(orderId)
      setActionMessage('Your order and tickets have been cancelled successfully.')
      setCancelModalOrderId(null)
      loadData()
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Cancellation failed')
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
        <Navbar />
        <AuthModal />
        <div className="flex-1 max-w-md mx-auto px-4 py-24 text-center">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center mx-auto mb-4">
            <Ticket className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-ink-900 brand-font">Sign in to view your tickets</h2>
          <p className="text-sm text-ink-600 mt-2">
            Access your bookings, QR codes, and saved events in one place.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="mt-6 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold text-sm shadow-sm"
          >
            Sign in now
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Card Header */}
        <div className="p-6 rounded-3xl bg-white border border-surface-200 shadow-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-500 text-white font-bold flex items-center justify-center text-2xl shadow-sm">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-ink-900 brand-font">{user.name}</h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 text-brand-700 uppercase">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-ink-500 mt-0.5">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-center">
            <div className="px-4 py-2 rounded-xl bg-surface-50 border border-surface-200">
              <p className="text-lg font-bold text-ink-900 font-mono">{tickets.length}</p>
              <p className="text-[11px] text-ink-500 font-medium">Tickets Issued</p>
            </div>
            <div className="px-4 py-2 rounded-xl bg-surface-50 border border-surface-200">
              <p className="text-lg font-bold text-ink-900 font-mono">{savedEvents.length}</p>
              <p className="text-[11px] text-ink-500 font-medium">Saved Events</p>
            </div>
          </div>
        </div>

        {/* Action feedback message */}
        {actionMessage && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between">
            <span>{actionMessage}</span>
            <button onClick={() => setActionMessage(null)} className="text-emerald-600 hover:text-emerald-900 font-bold">
              ✕
            </button>
          </div>
        )}

        {/* Tab Switcher */}
        <div className="flex border-b border-surface-200 mb-8 gap-8">
          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'tickets' })}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'tickets'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>My Tickets ({tickets.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'orders' })}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'orders'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchParams({ tab: 'saved' })}
            className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'saved'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>Saved Events ({savedEvents.length})</span>
          </button>
        </div>

        {/* Tab 1: My Tickets with Real QR Codes */}
        {activeTab === 'tickets' && (
          <div>
            {tickets.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-surface-200 p-8 shadow-sm max-w-md mx-auto">
                <Ticket className="w-12 h-12 text-ink-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-ink-900 brand-font">No tickets yet</h3>
                <p className="text-xs text-ink-500 mt-1">
                  When you register or buy passes for an event, your verifiable e-tickets will appear here.
                </p>
                <Link
                  to="/events"
                  className="mt-5 inline-block px-5 py-2.5 rounded-xl bg-brand-500 text-white font-semibold text-xs"
                >
                  Discover Events
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="relative bg-white rounded-3xl border border-surface-200 overflow-hidden shadow-card p-6 flex flex-col justify-between"
                  >
                    <div>
                      {/* Ticket Header & Status */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <span className="text-[10px] font-bold text-brand-600 tracking-wider uppercase font-mono">
                            {t.ticketNumber}
                          </span>
                          <h3 className="font-bold text-lg text-ink-900 leading-tight mt-0.5">
                            {t.eventTitle}
                          </h3>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            t.status === 'VALID'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : t.status === 'CHECKED_IN'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-surface-200 text-ink-500'
                          }`}
                        >
                          {t.status === 'CHECKED_IN' ? '✓ Checked in' : t.status}
                        </span>
                      </div>

                      {/* Event Details */}
                      <div className="space-y-1.5 text-xs text-ink-600 mb-5">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-brand-500" />
                          <span>
                            {new Date(t.eventStartAt).toLocaleDateString('en-IN', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-ink-400" />
                          <span>{t.venueName || t.eventCity}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-semibold text-ink-800">
                          <span className="text-brand-600">Pass Type:</span>
                          <span>{t.ticketTypeName}</span>
                          {t.seatLabel && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-surface-100 font-mono">
                              Seat {t.seatLabel}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* QR Code and Attendee Name */}
                    <div className="pt-4 border-t border-dashed border-surface-200 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-ink-400 uppercase">TICKET HOLDER</p>
                        <p className="text-sm font-bold text-ink-900">{t.attendeeName}</p>
                        <p className="text-[11px] text-ink-500">{t.attendeeEmail}</p>
                      </div>

                      {t.qrCodeImage && (
                        <div className="text-center">
                          <img
                            src={t.qrCodeImage}
                            alt="Ticket QR Code"
                            className="w-20 h-20 rounded-xl border border-surface-200 p-1 bg-white shadow-sm"
                          />
                          <span className="text-[9px] text-ink-400 font-mono block mt-1">SCAN AT ENTRY</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Order History */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-surface-200 p-8 shadow-sm max-w-md mx-auto">
                <p className="text-sm text-ink-600">No order history found.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-xs text-ink-500">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-surface-200 text-ink-600'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-base text-ink-900 mt-1">{order.eventTitle}</h4>
                    <p className="text-xs text-ink-500 mt-0.5">
                      Purchased on {new Date(order.createdAt).toLocaleDateString('en-IN')} • {order.items.length} item(s)
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-bold font-mono text-ink-900">
                        {order.totalAmount === 0 ? 'Free' : `₹${order.totalAmount}`}
                      </p>
                      <p className="text-[10px] text-ink-400">Total Paid</p>
                    </div>

                    {order.status === 'COMPLETED' && (
                      <button
                        type="button"
                        onClick={() => handleCancelOrder(order.id)}
                        className="px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors"
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Saved Events */}
        {activeTab === 'saved' && (
          <div>
            {savedEvents.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-surface-200 p-8 shadow-sm max-w-md mx-auto">
                <Heart className="w-12 h-12 text-rose-300 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-ink-900 brand-font">No saved events</h3>
                <p className="text-xs text-ink-500 mt-1">
                  Click the heart icon on any event card to save it here for later.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedEvents.map((e) => (
                  <Link
                    key={e.id}
                    to={`/events/${e.slug || e.id}`}
                    className="p-4 rounded-2xl bg-white border border-surface-200 shadow-sm hover:shadow-md transition-all flex gap-4 group"
                  >
                    <img
                      src={e.coverImage}
                      alt={e.title}
                      className="w-24 h-24 rounded-xl object-cover"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                          {e.title}
                        </h4>
                        <p className="text-xs text-ink-500 mt-1">{e.city}</p>
                      </div>
                      <p className="text-xs font-bold text-brand-600 font-mono">
                        {e.lowestPrice === 0 ? 'Free' : `From ₹${e.lowestPrice}`}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
export default AttendeeAccountPage
