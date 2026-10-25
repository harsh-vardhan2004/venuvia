import React, { useState } from 'react'
import { ordersApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import type { EventDetail, OrderSummary } from '@venuvia/shared'
import confetti from 'canvas-confetti'
import { X, CheckCircle2, Ticket, ShieldCheck, ArrowRight, Printer, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface CheckoutModalProps {
  event: EventDetail
  selectedTickets: Record<string, number> // ticketTypeId -> quantity
  selectedSeatIds: string[]
  isOpen: boolean
  onClose: () => void
  onSuccess?: (order: OrderSummary) => void
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  event,
  selectedTickets,
  selectedSeatIds,
  isOpen,
  onClose,
  onSuccess
}) => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState(user?.name?.split(' ')[0] || '')
  const [lastName, setLastName] = useState(user?.name?.split(' ').slice(1).join(' ') || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState(user?.phone || '+91 ')
  const [promoCodeInput, setPromoCodeInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<any>(null)
  const [promoError, setPromoError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  const [completedOrder, setCompletedOrder] = useState<OrderSummary | null>(null)

  if (!isOpen) return null

  // Compute selected items
  const items = Object.entries(selectedTickets)
    .filter(([_, qty]) => qty > 0)
    .map(([ticketTypeId, quantity]) => {
      const tt = event.ticketTypes.find(t => t.id === ticketTypeId)
      return {
        ticketTypeId,
        name: tt?.name || 'Standard Pass',
        price: tt?.price || 0,
        quantity,
        subtotal: (tt?.price || 0) * quantity
      }
    })

  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0)

  // Calculate discount
  let discountAmount = 0
  if (appliedPromo) {
    if (appliedPromo.discountType === 'PERCENTAGE') {
      discountAmount = (subtotal * appliedPromo.discountValue) / 100
    } else {
      discountAmount = Math.min(subtotal, appliedPromo.discountValue)
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount)
  const feeAmount = discountedSubtotal > 0 ? Math.round(discountedSubtotal * 0.05 * 100) / 100 : 0
  const taxAmount = feeAmount > 0 ? Math.round(feeAmount * 0.18 * 100) / 100 : 0
  const totalAmount = Math.round((discountedSubtotal + feeAmount + taxAmount) * 100) / 100
  const isFree = totalAmount === 0

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!promoCodeInput.trim()) return
    setPromoError(null)

    try {
      const res = await ordersApi.applyPromo(event.id, promoCodeInput.trim())
      setAppliedPromo(res)
    } catch (err: any) {
      setAppliedPromo(null)
      setPromoError(err.response?.data?.error?.message || 'Invalid promotional code')
    }
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()
    setCheckoutError(null)
    setIsSubmitting(true)

    try {
      const orderPayload = {
        eventId: event.id,
        items: items.map(i => ({
          ticketTypeId: i.ticketTypeId,
          quantity: i.quantity,
          seatIds: selectedSeatIds.length > 0 ? selectedSeatIds : undefined
        })),
        attendee: {
          firstName,
          lastName: lastName || 'Guest',
          email,
          phone
        },
        promoCode: appliedPromo ? appliedPromo.code : undefined
      }

      // 1. Create order
      let order = await ordersApi.create(orderPayload)

      // 2. If paid, complete verification
      if (!isFree) {
        order = await ordersApi.verifyPayment(order.id, `pay_${Date.now()}`)
      }

      // Fire celebratory confetti!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      })

      setCompletedOrder(order)
      if (onSuccess) onSuccess(order)
    } catch (err: any) {
      setCheckoutError(err.response?.data?.error?.message || err.message || 'Booking creation failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-surface-200 overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-100 bg-surface-50">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-brand-600 uppercase">
              {completedOrder ? 'BOOKING CONFIRMED' : 'CHECKOUT & REGISTRATION'}
            </span>
            <h3 className="font-bold text-lg text-ink-900 leading-tight mt-0.5 line-clamp-1">
              {event.title}
            </h3>
            <p className="text-xs text-ink-500 mt-0.5">
              {new Date(event.startAt).toLocaleDateString('en-IN', {
                weekday: 'short',
                month: 'short',
                day: 'numeric'
              })} • {event.city}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-ink-400 hover:text-ink-800 rounded-full hover:bg-surface-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success View */}
        {completedOrder ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 ring-8 ring-emerald-50/50">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-ink-900 brand-font">You are going!</h3>
            <p className="text-sm text-ink-600 mt-1">
              Your tickets have been reserved and sent to <strong>{completedOrder.attendeeEmail}</strong>
            </p>

            <div className="p-4 rounded-2xl bg-surface-50 border border-surface-200 text-left my-6 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-ink-500">Booking Reference:</span>
                <span className="font-mono font-bold text-ink-900">{completedOrder.orderNumber}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ink-500">Tickets Issued:</span>
                <span className="font-semibold text-ink-900">{completedOrder.tickets.length} Ticket(s)</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-ink-500">Total Paid:</span>
                <span className="font-bold text-brand-600">
                  {completedOrder.totalAmount === 0 ? 'Free' : `₹${completedOrder.totalAmount}`}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  navigate('/account')
                }}
                className="w-full py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                <span>View Tickets in My Account</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="w-full py-2.5 rounded-xl border border-surface-300 hover:bg-surface-100 text-ink-700 font-medium text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Order Receipt</span>
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleCheckout} className="p-6 space-y-5">
            {checkoutError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {checkoutError}
              </div>
            )}

            {/* Attendee Info Fields */}
            <div>
              <h4 className="text-xs font-bold text-ink-600 uppercase tracking-wider mb-3">
                Attendee Contact Information
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className="block text-xs font-semibold text-ink-700 mb-1">Email Address (for ticket delivery) *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div className="mt-3">
                <label className="block text-xs font-semibold text-ink-700 mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Promo Code Input */}
            <div className="pt-2">
              <label className="block text-xs font-semibold text-ink-700 mb-1">Promotional / Discount Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. SUNBURN20, WELCOME100"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs uppercase font-mono rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 rounded-xl bg-surface-100 hover:bg-surface-200 text-ink-800 text-xs font-semibold transition-colors"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Code {appliedPromo.code} applied! ({appliedPromo.discountValue}{appliedPromo.discountType === 'PERCENTAGE' ? '%' : '₹'} off)
                </p>
              )}
              {promoError && (
                <p className="text-[11px] text-red-600 mt-1">{promoError}</p>
              )}
            </div>

            {/* Order Summary Calculation */}
            <div className="p-4 rounded-2xl bg-surface-50 border border-surface-200 space-y-2 text-xs">
              <div className="font-semibold text-ink-800 pb-1 border-b border-surface-200">
                Order Breakdown
              </div>

              {items.map(item => (
                <div key={item.ticketTypeId} className="flex justify-between text-ink-600">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="font-mono">{item.price === 0 ? 'Free' : `₹${item.subtotal}`}</span>
                </div>
              ))}

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount</span>
                  <span className="font-mono">-₹{discountAmount}</span>
                </div>
              )}

              {feeAmount > 0 && (
                <div className="flex justify-between text-ink-500">
                  <span>Convenience Fee (5%)</span>
                  <span className="font-mono">₹{feeAmount}</span>
                </div>
              )}

              {taxAmount > 0 && (
                <div className="flex justify-between text-ink-500">
                  <span>GST on Fee (18%)</span>
                  <span className="font-mono">₹{taxAmount}</span>
                </div>
              )}

              <div className="pt-2 border-t border-surface-200 flex justify-between font-bold text-sm text-ink-900">
                <span>Total Payable:</span>
                <span className="text-brand-600 font-mono text-base">
                  {totalAmount === 0 ? 'Free' : `₹${totalAmount}`}
                </span>
              </div>
            </div>

            {/* Terms notice */}
            <div className="flex items-center gap-2 text-[11px] text-ink-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Safe & verified reservation. E-tickets generated instantly.</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || items.length === 0}
              className="w-full py-3.5 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                'Processing Order...'
              ) : isFree ? (
                <>
                  <span>Complete Free Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Pay ₹{totalAmount} & Get Tickets</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
