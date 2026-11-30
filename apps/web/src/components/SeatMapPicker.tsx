import React, { useState, useRef, MouseEvent } from 'react'
import type { SeatSummary } from '@venuvia/shared'
import { Check, Eye, X, Sparkles, Volume2, Maximize2 } from 'lucide-react'

interface SeatMapPickerProps {
  seats: SeatSummary[]
  maxSeats: number
  selectedSeatIds: string[]
  onToggleSeat: (seatId: string) => void
}

export const SeatMapPicker: React.FC<SeatMapPickerProps> = ({
  seats,
  maxSeats,
  selectedSeatIds,
  onToggleSeat
}) => {
  const [previewSeat, setPreviewSeat] = useState<SeatSummary | null>(null)
  const [camPan, setCamPan] = useState({ x: 0, y: 0 })

  if (!seats || seats.length === 0) return null

  // Group seats by row
  const rowsMap = new Map<string, SeatSummary[]>()
  seats.forEach(seat => {
    const existing = rowsMap.get(seat.row) || []
    existing.push(seat)
    rowsMap.set(seat.row, existing)
  })

  const rows = Array.from(rowsMap.entries()).sort(([a], [b]) => a.localeCompare(b))

  // Calculate 3D perspective variables from seat row and number
  const getSeatPerspective = (seat: SeatSummary) => {
    const rowCharCode = seat.row.toUpperCase().charCodeAt(0) - 65 // A=0, B=1, C=2...
    const distanceMeters = 8 + rowCharCode * 4.5
    const seatNum = parseInt(seat.seatNumber) || 4
    const horizontalAngle = (seatNum - 4.5) * 7.5 // negative = left, positive = right
    const stageScale = Math.max(0.65, 1.4 - rowCharCode * 0.16)

    return {
      distanceMeters,
      horizontalAngle,
      stageScale,
      sightline: rowCharCode <= 1 ? '100% Unobstructed Stage Front' : 'Clear Elevated Amphitheatre Sightline',
      acoustics: rowCharCode <= 2 ? 'Subwoofer & Vocals Direct Range' : 'Surround Stereo Sweet-Spot'
    }
  }

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    setCamPan({ x, y })
  }

  return (
    <div className="p-5 rounded-2xl bg-white border border-surface-200 shadow-sm mt-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h4 className="font-bold text-sm text-ink-900">Reserved Seating Map</h4>
            <span className="px-2 py-0.5 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-[10px] font-bold">
              3D POV Available
            </span>
          </div>
          <p className="text-xs text-ink-500">
            Pick up to {maxSeats} seat{maxSeats > 1 ? 's' : ''} • Click 👁️ on any seat to preview the stage view
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded border border-surface-400 bg-white" />
            <span className="text-ink-600">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-brand-500 text-white" />
            <span className="text-ink-600">Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-surface-300" />
            <span className="text-ink-600">Occupied</span>
          </div>
        </div>
      </div>

      {/* Stage Visual */}
      <div className="w-full flex flex-col items-center mb-6">
        <div className="w-48 h-2 rounded-t-full bg-brand-400/50 shadow-[0_0_12px_rgba(255,90,31,0.4)]" />
        <div className="w-64 py-1.5 rounded-b-xl bg-gradient-to-b from-surface-100 to-surface-50 border border-surface-200 text-center text-[10px] font-bold tracking-widest text-ink-600 uppercase flex items-center justify-center gap-2">
          <Sparkles className="w-3 h-3 text-brand-500" />
          <span>MAIN STAGE / PERFORMANCE PROSCENIUM</span>
        </div>
      </div>

      {/* Rows & Seats Grid */}
      <div className="space-y-3 flex flex-col items-center overflow-x-auto pb-2">
        {rows.map(([rowLabel, rowSeats]) => (
          <div key={rowLabel} className="flex items-center gap-2">
            <span className="w-5 text-xs font-bold text-ink-500 text-right font-mono">
              {rowLabel}
            </span>
            <div className="flex items-center gap-2">
              {rowSeats
                .sort((a, b) => parseInt(a.seatNumber) - parseInt(b.seatNumber))
                .map((seat) => {
                  const isSelected = selectedSeatIds.includes(seat.id)
                  const isAvailable = seat.status === 'AVAILABLE'

                  return (
                    <div key={seat.id} className="relative group/seat">
                      <button
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => onToggleSeat(seat.id)}
                        title={`Row ${seat.row}, Seat ${seat.seatNumber} (₹${seat.price})`}
                        className={`w-8 h-8 rounded-xl text-xs font-bold font-mono transition-all duration-200 flex items-center justify-center shadow-sm ${
                          isSelected
                            ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30 scale-105 ring-2 ring-brand-300'
                            : isAvailable
                            ? 'bg-white border border-surface-300 text-ink-800 hover:border-brand-500 hover:text-brand-600 hover:scale-105 active:scale-95'
                            : 'bg-surface-200 text-surface-400 cursor-not-allowed opacity-50'
                        }`}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : seat.seatNumber}
                      </button>

                      {/* Small 3D POV preview button on hover */}
                      {isAvailable && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setPreviewSeat(seat)
                          }}
                          className="opacity-0 group-hover/seat:opacity-100 absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-ink-900 text-white text-[9px] flex items-center justify-center shadow-md transition-opacity duration-200 hover:scale-110"
                          title="Virtual 3D View from this seat"
                        >
                          <Eye className="w-3 h-3 text-amber-400" />
                        </button>
                      )}
                    </div>
                  )
                })}
            </div>
            <span className="w-5 text-xs font-bold text-ink-500 font-mono">
              {rowLabel}
            </span>
          </div>
        ))}
      </div>

      {/* Selected Seats Chips & Quick 3D View Bar */}
      {selectedSeatIds.length > 0 && (
        <div className="mt-5 pt-4 border-t border-surface-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <span className="text-ink-600">
            Selected Seats: <strong className="text-ink-900">{selectedSeatIds.length}</strong> of {maxSeats}
          </span>

          <div className="flex items-center gap-2">
            {selectedSeatIds.map((id) => {
              const s = seats.find((seat) => seat.id === id)
              if (!s) return null
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPreviewSeat(s)}
                  className="px-2.5 py-1 rounded-lg bg-surface-100 hover:bg-brand-50 text-ink-800 hover:text-brand-600 font-semibold text-[11px] flex items-center gap-1 transition-colors border border-surface-200"
                >
                  <Eye className="w-3 h-3 text-brand-500" />
                  <span>Row {s.row}-{s.seatNumber} POV</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3D VIRTUAL STAGE VIEW MODAL                               */}
      {/* ========================================================= */}
      {previewSeat && (() => {
        const p = getSeatPerspective(previewSeat)
        const isSelected = selectedSeatIds.includes(previewSeat.id)

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-950/80 backdrop-blur-md animate-fade-in"
            onClick={() => setPreviewSeat(null)}
          >
            <div
              className="relative w-full max-w-2xl bg-gradient-to-b from-ink-900 to-ink-950 text-white rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-white/10 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-400 border border-brand-400/30 font-mono text-[10px] font-bold uppercase tracking-wider">
                      Virtual 3D Stage POV
                    </span>
                    <span className="font-mono text-xs text-white/60">
                      Row {previewSeat.row}, Seat {previewSeat.seatNumber}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-white brand-font mt-1">
                    Perspective View from Row {previewSeat.row} • Seat {previewSeat.seatNumber}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewSeat(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive 3D Perspective Canvas Simulation */}
              <div
                onMouseMove={handleStageMouseMove}
                className="relative h-64 sm:h-72 w-full overflow-hidden bg-gradient-to-b from-ink-950 via-[#0d1017] to-ink-900 flex items-end justify-center cursor-crosshair select-none"
              >
                {/* Overhead Stage Spotlights */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none opacity-40"
                  style={{
                    background: `radial-gradient(circle at ${50 + p.horizontalAngle * 0.8}% 0%, rgba(255, 90, 31, 0.6) 0%, rgba(255, 180, 0, 0.25) 30%, transparent 70%)`
                  }}
                />

                {/* Left and Right Stage Spotlights */}
                <div
                  className="absolute top-0 left-10 w-24 h-full bg-gradient-to-b from-cyan-400/20 via-transparent to-transparent -rotate-12 pointer-events-none"
                />
                <div
                  className="absolute top-0 right-10 w-24 h-full bg-gradient-to-b from-brand-500/25 via-transparent to-transparent rotate-12 pointer-events-none"
                />

                {/* Simulated 3D Stage Proscenium */}
                <div
                  style={{
                    transform: `scale(${p.stageScale}) translate(${camPan.x - p.horizontalAngle}px, ${camPan.y}px)`,
                    transition: 'transform 0.15s ease-out'
                  }}
                  className="relative z-10 w-full max-w-lg mb-4 flex flex-col items-center"
                >
                  {/* Stage Lighting Rig Truss */}
                  <div className="w-72 h-1.5 rounded-full bg-white/30 mb-2 shadow-[0_0_15px_#fff]" />

                  {/* Stage Platform */}
                  <div className="relative w-80 sm:w-96 h-28 rounded-2xl bg-gradient-to-t from-ink-900 to-indigo-950/80 border-t-2 border-brand-500 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
                    {/* Performer Silhouette */}
                    <div className="w-12 h-20 bg-gradient-to-t from-ink-950 to-brand-400 rounded-t-full shadow-lg relative flex items-center justify-center">
                      <div className="w-4 h-4 rounded-full bg-amber-300 absolute -top-2 shadow-[0_0_10px_#fde047]" />
                    </div>

                    {/* Stage Floor Glow Grid */}
                    <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-brand-500/30 to-transparent" />
                  </div>
                </div>

                {/* Silhouette of Attendees in Front Row */}
                <div className="absolute inset-x-0 bottom-0 h-10 flex items-end justify-between px-6 pointer-events-none opacity-40">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-8 bg-ink-950 rounded-t-full -mb-2"
                      style={{ height: `${24 + (i % 3) * 6}px` }}
                    />
                  ))}
                </div>

                {/* Angle Overlay Indicator */}
                <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-white/70">
                  POV Angle: {p.horizontalAngle > 0 ? `+${p.horizontalAngle.toFixed(1)}° Right` : p.horizontalAngle < 0 ? `${p.horizontalAngle.toFixed(1)}° Left` : '0.0° Center'}
                </div>
              </div>

              {/* Perspective Specs Grid */}
              <div className="p-5 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-white/10 bg-white/[0.02]">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Distance to Stage</p>
                  <p className="font-mono text-base font-bold text-white mt-0.5">~{p.distanceMeters.toFixed(1)} meters</p>
                  <p className="text-[10px] text-brand-400 mt-0.5">Direct Line of Sight</p>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Sightline Rating</p>
                  <p className="font-mono text-sm font-bold text-emerald-400 mt-0.5">{p.sightline}</p>
                  <p className="text-[10px] text-white/50 mt-0.5">Elevated rake slope</p>
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/5 col-span-2 sm:col-span-1">
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Acoustic Zone</p>
                  <p className="font-mono text-sm font-bold text-amber-300 mt-0.5 flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{p.acoustics}</span>
                  </p>
                  <p className="text-[10px] text-white/50 mt-0.5">Tuned venue acoustics</p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="p-4 border-t border-white/10 bg-white/[0.04] flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-white/60">Ticket Price:</span>
                  <span className="ml-1.5 font-bold font-mono text-white text-sm">₹{previewSeat.price}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewSeat(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    Close Preview
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onToggleSeat(previewSeat.id)
                      setPreviewSeat(null)
                    }}
                    className={`px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-rose-600 hover:bg-rose-700 text-white'
                        : 'bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/20'
                    }`}
                  >
                    {isSelected ? (
                      <span>Deselect Seat</span>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm Row {previewSeat.row}, Seat {previewSeat.seatNumber}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
export default SeatMapPicker
