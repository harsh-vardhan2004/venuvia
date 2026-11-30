import React, { useState, useRef, MouseEvent } from 'react'
import type { TicketSummary } from '@venuvia/shared'
import { Calendar, MapPin, QrCode, RotateCcw, ShieldCheck, Sparkles, User, Ticket as TicketIcon } from 'lucide-react'
import { prefersReducedMotion } from '../lib/animations'

interface TicketPass3DProps {
  ticket: TicketSummary
}

export const TicketPass3D: React.FC<TicketPass3DProps> = ({ ticket }) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Max 14deg tilt
    const rotX = ((y - centerY) / centerY) * -12
    const rotY = ((x - centerX) / centerX) * 12

    setRotateX(rotX)
    setRotateY(rotY)

    // Glare position in percentages
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35
    })
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setGlarePos(prev => ({ ...prev, opacity: 0 }))
  }

  const toggleFlip = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFlipped(prev => !prev)
  }

  const eventDate = new Date(ticket.eventStartAt)
  const formattedDate = eventDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
  const formattedTime = eventDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })

  // Dynamic status styling
  const isCheckedIn = ticket.status === 'CHECKED_IN'
  const isCancelled = ticket.status === 'CANCELLED'

  return (
    <div
      className="perspective-1000 select-none py-2"
      style={{ perspective: '1200px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY + (isFlipped ? 180 : 0)}deg)`,
          transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)'
        }}
        className="relative w-full min-h-[380px] rounded-3xl cursor-pointer will-change-transform shadow-2xl"
      >
        {/* ========================================================= */}
        {/* FRONT OF VIP TICKET PASS                                  */}
        {/* ========================================================= */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white via-surface-50 to-amber-50/40 border border-amber-200/80 p-6 flex flex-col justify-between overflow-hidden"
        >
          {/* Holographic foil sheen overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-40 mix-blend-color-dodge transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 215, 0, 0.45) 0%, rgba(255, 105, 180, 0.25) 35%, rgba(64, 224, 208, 0.3) 65%, transparent 80%)`,
              opacity: glarePos.opacity
            }}
          />

          {/* Luxury metallic top border accent */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-brand-500 to-amber-400" />

          {/* Decorative Security Watermark */}
          <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-brand-500/5 pointer-events-none flex items-center justify-center font-extrabold text-7xl text-brand-500/10 rotate-12">
            VIP
          </div>

          {/* Top Row: Ticket Number & Holographic Badge */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-ink-500 uppercase">
                  {ticket.ticketNumber}
                </span>
              </div>
              <h3 className="font-extrabold text-xl text-ink-900 brand-font leading-tight mt-1 line-clamp-2">
                {ticket.eventTitle}
              </h3>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest border shadow-sm ${
                  isCheckedIn
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : isCancelled
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-amber-100/90 text-amber-900 border-amber-300'
                }`}
              >
                {isCheckedIn ? '✓ USED' : isCancelled ? 'CANCELLED' : 'VIP PASS'}
              </span>
              <span className="text-[9px] font-mono text-ink-400 uppercase tracking-wider">
                SECURE TICKET
              </span>
            </div>
          </div>

          {/* Middle: Event Time, Venue, and Tier Details */}
          <div className="relative z-10 my-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-ink-700 font-semibold">
              <Calendar className="w-4 h-4 text-brand-500 shrink-0" />
              <span>{formattedDate} • {formattedTime}</span>
            </div>

            <div className="flex items-center gap-2 text-ink-600">
              <MapPin className="w-4 h-4 text-ink-400 shrink-0" />
              <span className="line-clamp-1">{ticket.venueName || ticket.eventCity}</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-brand-50 text-brand-700 font-bold border border-brand-200/80 text-xs">
                {ticket.ticketTypeName}
              </span>
              {ticket.seatLabel && (
                <span className="px-3 py-1 rounded-xl bg-ink-900 text-white font-mono font-bold text-xs shadow-sm">
                  Seat: {ticket.seatLabel}
                </span>
              )}
            </div>
          </div>

          {/* Bottom Row: Holder Name & Interactive 3D Flip Trigger */}
          <div className="relative z-10 pt-4 border-t border-dashed border-amber-200/90 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold text-ink-400 uppercase tracking-wider">
                TICKET HOLDER
              </p>
              <p className="text-sm font-bold text-ink-900 truncate max-w-[170px]">
                {ticket.attendeeName}
              </p>
            </div>

            <button
              type="button"
              onClick={toggleFlip}
              className="group/btn px-3.5 py-2 rounded-xl bg-ink-900 hover:bg-brand-600 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 group-hover/btn:rotate-180 transition-transform duration-500" />
              <span>Flip for QR</span>
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BACK OF VIP TICKET PASS (Rotated 180deg)                   */}
        {/* ========================================================= */}
        <div
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-ink-950 via-ink-900 to-ink-950 text-white border border-white/10 p-6 flex flex-col justify-between overflow-hidden shadow-2xl"
        >
          {/* Subtle neon glow */}
          <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />

          {/* Back Top Header */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-brand-500 text-white font-bold flex items-center justify-center text-xs">
                v.
              </span>
              <span className="text-xs font-bold tracking-widest uppercase text-white/90 font-mono">
                VENUVIA VERIFIED
              </span>
            </div>

            <button
              type="button"
              onClick={toggleFlip}
              className="text-xs text-white/70 hover:text-white flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Front</span>
            </button>
          </div>

          {/* High-Contrast Interactive QR Code */}
          <div className="relative z-10 my-auto py-2 flex flex-col items-center justify-center">
            <div className="p-3.5 rounded-2xl bg-white shadow-2xl border-2 border-brand-500/40 relative group/qr">
              {ticket.qrCodeImage ? (
                <img
                  src={ticket.qrCodeImage}
                  alt={`QR for ${ticket.ticketNumber}`}
                  className="w-36 h-36 object-contain"
                />
              ) : (
                <div className="w-36 h-36 bg-surface-100 flex flex-col items-center justify-center text-ink-900">
                  <QrCode className="w-24 h-24 text-ink-900" />
                  <span className="text-[10px] font-mono font-bold mt-1">VERIFIED QR</span>
                </div>
              )}

              {/* Scanning laser animation bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-2 top-2 h-0.5 bg-brand-500 shadow-[0_0_8px_#FF5A1F] animate-pulse pointer-events-none"
              />
            </div>

            <p className="mt-2 text-[11px] font-mono text-white/70 font-bold tracking-wider">
              {ticket.ticketNumber}
            </p>
            <p className="text-[10px] text-white/50">Present at venue entrance for rapid optical check-in</p>
          </div>

          {/* Barcode & Security Hash Footer */}
          <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/60 font-mono">
            <div>
              <p className="uppercase text-[9px] text-white/40">SECURITY ID</p>
              <p className="font-bold text-white/80">{ticket.id.slice(-10).toUpperCase()}</p>
            </div>
            <div className="flex items-center gap-1.5 text-brand-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="font-sans font-bold">Encrypted Pass</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default TicketPass3D
