import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { SeatMapPicker } from '../components/SeatMapPicker'
import { CheckoutModal } from '../components/CheckoutModal'
import { eventsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import type { EventDetail } from '@venuvia/shared'
import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  Heart,
  ChevronDown,
  ShieldCheck,
  Building,
  Globe,
  Plus,
  Minus,
  Check,
  AlertCircle
} from 'lucide-react'

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { user, openAuthModal } = useAuth()

  const [event, setEvent] = useState<EventDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isSaved, setIsSaved] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  // Ticket selection state: ticketTypeId -> quantity
  const [selectedTickets, setSelectedTickets] = useState<Record<string, number>>({})
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([])
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  useEffect(() => {
    if (!id) return
    setIsLoading(true)
    eventsApi
      .getById(id)
      .then((data) => {
        setEvent(data)
        setIsSaved(data.isSaved || false)

        // Initialize default selection with 1 for the first available ticket type
        const initialSelection: Record<string, number> = {}
        const firstAvailable = data.ticketTypes.find((t) => !t.isSoldOut)
        if (firstAvailable) {
          initialSelection[firstAvailable.id] = 1
        }
        setSelectedTickets(initialSelection)
      })
      .catch((err) => {
        setError(err.response?.data?.error?.message || 'Event not found')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])

  const handleFavorite = async () => {
    if (!user) {
      openAuthModal('login')
      return
    }
    if (!event) return
    try {
      const res = await eventsApi.toggleSave(event.id)
      setIsSaved(res.isSaved)
    } catch {}
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2000)
  }

  const updateQuantity = (ticketTypeId: string, delta: number, max: number) => {
    const current = selectedTickets[ticketTypeId] || 0
    const next = Math.max(0, Math.min(max, current + delta))
    setSelectedTickets({
      ...selectedTickets,
      [ticketTypeId]: next
    })
  }

  const handleToggleSeat = (seatId: string) => {
    if (selectedSeatIds.includes(seatId)) {
      setSelectedSeatIds(selectedSeatIds.filter((s) => s !== seatId))
    } else {
      // Limit selected seats to total quantity of tickets requiring seating
      setSelectedSeatIds([...selectedSeatIds, seatId])
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-50">
        <Navbar />
        <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-pulse w-full">
          <div className="h-96 bg-surface-200 rounded-3xl mb-8" />
          <div className="h-8 bg-surface-200 rounded w-2/3 mb-4" />
          <div className="h-4 bg-surface-200 rounded w-1/3 mb-8" />
        </div>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-50">
        <Navbar />
        <div className="flex-1 max-w-lg mx-auto px-4 py-24 text-center">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-ink-900 brand-font">Event Not Found</h2>
          <p className="text-sm text-ink-600 mt-2">{error || 'This event does not exist or has been removed.'}</p>
          <Link
            to="/events"
            className="mt-6 inline-block px-5 py-2.5 rounded-xl bg-brand-500 text-white font-semibold text-xs"
          >
            Explore Other Events
          </Link>
        </div>
      </div>
    )
  }

  // Calculate total tickets and subtotal
  const totalQuantity = Object.values(selectedTickets).reduce((sum, q) => sum + q, 0)
  const ticketSubtotal = Object.entries(selectedTickets).reduce((sum, [ttId, qty]) => {
    const tt = event.ticketTypes.find((t) => t.id === ttId)
    return sum + (tt ? tt.price * qty : 0)
  }, 0)

  const startDate = new Date(event.startAt)
  const formattedDate = startDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
  const formattedTime = startDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      {/* Checkout Modal */}
      <CheckoutModal
        event={event}
        selectedTickets={selectedTickets}
        selectedSeatIds={selectedSeatIds}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Cover Hero Banner */}
        <div className="relative aspect-[21/9] max-h-[480px] w-full rounded-3xl overflow-hidden bg-ink-900 shadow-xl">
          <img
            src={event.coverImage}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Overlay Actions */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-3 rounded-full bg-white/90 hover:bg-white text-ink-800 backdrop-blur-md shadow-md transition-all flex items-center gap-1.5 text-xs font-bold"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedLink ? 'Copied Link' : 'Share'}</span>
            </button>
            <button
              type="button"
              onClick={handleFavorite}
              className={`p-3 rounded-full backdrop-blur-md shadow-md transition-all ${
                isSaved ? 'bg-rose-50 text-rose-600' : 'bg-white/90 hover:bg-white text-ink-800'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
            </button>
          </div>

          {/* Category Pill and City */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-500 text-white tracking-wide uppercase">
              {event.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold brand-font mt-2 leading-tight">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Two-Column Grid: Details & Sticky Ticket Checkout Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8">
          {/* Left Column: Event Information */}
          <div className="lg:col-span-7 space-y-8">
            {/* Quick Timing & Venue Bar */}
            <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-ink-900">Date and time</h4>
                  <p className="text-xs text-ink-600 mt-0.5">
                    {formattedDate} • {formattedTime} ({event.timezone})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-4 border-t border-surface-100">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-ink-900">Location</h4>
                  <p className="text-xs font-semibold text-ink-800 mt-0.5">
                    {event.venueName || event.city}
                  </p>
                  {event.venueAddress && (
                    <p className="text-xs text-ink-500 mt-0.5">{event.venueAddress}</p>
                  )}
                  {event.onlineUrl && (
                    <a
                      href={event.onlineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-600 font-bold hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Online Event Link</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* About This Event */}
            <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm">
              <h3 className="text-xl font-bold text-ink-900 brand-font mb-4">
                About this event
              </h3>
              <p className="text-sm text-ink-700 leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Reserved Seating Map (if venue has sections & seats) */}
            {event.seats && event.seats.length > 0 && (
              <SeatMapPicker
                seats={event.seats}
                maxSeats={totalQuantity || 1}
                selectedSeatIds={selectedSeatIds}
                onToggleSeat={handleToggleSeat}
              />
            )}

            {/* Organizer Card */}
            <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={
                    event.organizer.logoUrl ||
                    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=120'
                  }
                  alt={event.organizer.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-surface-200"
                />
                <div>
                  <p className="text-[11px] font-bold text-ink-400 uppercase tracking-wider">
                    ORGANIZED BY
                  </p>
                  <h4 className="text-base font-bold text-ink-900">{event.organizer.name}</h4>
                  {event.organizer.description && (
                    <p className="text-xs text-ink-500 mt-0.5 max-w-md line-clamp-1">
                      {event.organizer.description}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert(`Following ${event.organizer.name}!`)}
                className="px-4 py-2 rounded-xl border border-surface-300 hover:border-brand-500 hover:text-brand-600 text-xs font-semibold text-ink-800 transition-colors"
              >
                Follow
              </button>
            </div>

            {/* Event Policies */}
            {event.policies && (
              <div className="p-5 rounded-2xl bg-surface-100 border border-surface-200 text-xs text-ink-600 space-y-1">
                <h5 className="font-bold text-ink-800 uppercase tracking-wider text-[11px]">
                  Organizer Policies & Terms
                </h5>
                <p>{event.policies}</p>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Ticket Selection & Checkout */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl bg-white border border-surface-200 shadow-xl p-6 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-ink-900 brand-font">
                  Select Tickets
                </h3>
                <p className="text-xs text-ink-500 mt-0.5">
                  Choose your passes and reserve your spot
                </p>
              </div>

              {/* Ticket Types List */}
              <div className="space-y-3">
                {event.ticketTypes.map((t) => {
                  const qty = selectedTickets[t.id] || 0

                  return (
                    <div
                      key={t.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        qty > 0
                          ? 'border-brand-500 bg-brand-50/20 shadow-sm'
                          : 'border-surface-200 hover:border-surface-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-ink-900">{t.name}</h4>
                            {t.category === 'VIP' && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                VIP
                              </span>
                            )}
                          </div>
                          {t.description && (
                            <p className="text-xs text-ink-500 mt-0.5">{t.description}</p>
                          )}
                          <div className="text-xs font-bold text-brand-600 mt-2 font-mono">
                            {t.price === 0 ? 'Free' : `₹${t.price}`}
                          </div>
                        </div>

                        {/* Quantity Counter */}
                        {t.isSoldOut ? (
                          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-surface-200 text-ink-500">
                            Sold out
                          </span>
                        ) : (
                          <div className="flex items-center gap-2 bg-surface-100 rounded-xl p-1 border border-surface-200">
                            <button
                              type="button"
                              onClick={() => updateQuantity(t.id, -1, t.maxPerOrder)}
                              disabled={qty <= 0}
                              className="w-7 h-7 rounded-lg bg-white text-ink-700 flex items-center justify-center hover:bg-surface-200 disabled:opacity-40 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-xs font-bold font-mono">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(t.id, 1, t.maxPerOrder)}
                              disabled={qty >= t.maxPerOrder}
                              className="w-7 h-7 rounded-lg bg-white text-ink-700 flex items-center justify-center hover:bg-surface-200 disabled:opacity-40 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Order Subtotal Preview */}
              <div className="p-4 rounded-2xl bg-surface-50 border border-surface-200 space-y-1.5 text-xs">
                <div className="flex justify-between text-ink-600">
                  <span>Selected Tickets:</span>
                  <span className="font-bold text-ink-900">{totalQuantity}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-ink-900 pt-2 border-t border-surface-200">
                  <span>Subtotal:</span>
                  <span className="font-mono text-brand-600 text-base">
                    {ticketSubtotal === 0 ? 'Free' : `₹${ticketSubtotal}`}
                  </span>
                </div>
              </div>

              {/* Checkout Trigger Button */}
              <button
                type="button"
                disabled={totalQuantity === 0}
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full py-4 px-6 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>{ticketSubtotal === 0 ? 'Register for Free' : `Checkout (₹${ticketSubtotal})`}</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-xs text-ink-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified by Venuvia Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
export default EventDetailPage
