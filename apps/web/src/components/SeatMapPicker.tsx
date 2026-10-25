import React from 'react'
import type { SeatSummary } from '@venuvia/shared'
import { Check } from 'lucide-react'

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
  if (!seats || seats.length === 0) return null

  // Group seats by row
  const rowsMap = new Map<string, SeatSummary[]>()
  seats.forEach(seat => {
    const existing = rowsMap.get(seat.row) || []
    existing.push(seat)
    rowsMap.set(seat.row, existing)
  })

  const rows = Array.from(rowsMap.entries()).sort(([a], [b]) => a.localeCompare(b))

  return (
    <div className="p-5 rounded-2xl bg-white border border-surface-200 shadow-sm mt-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-sm text-ink-900">Reserved Seating Map</h4>
          <p className="text-xs text-ink-500">
            Pick up to {maxSeats} seat{maxSeats > 1 ? 's' : ''} in the amphitheatre
          </p>
        </div>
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
        <div className="w-48 h-2 rounded-t-full bg-brand-400/40" />
        <div className="w-64 py-1 rounded-b-xl bg-surface-100 border border-surface-200 text-center text-[10px] font-bold tracking-widest text-ink-500 uppercase">
          STAGE / PERFORMANCE AREA
        </div>
      </div>

      {/* Rows & Seats Grid */}
      <div className="space-y-3 flex flex-col items-center">
        {rows.map(([rowLabel, rowSeats]) => (
          <div key={rowLabel} className="flex items-center gap-2">
            <span className="w-5 text-xs font-bold text-ink-500 text-right font-mono">
              {rowLabel}
            </span>
            <div className="flex items-center gap-1.5">
              {rowSeats
                .sort((a, b) => parseInt(a.seatNumber) - parseInt(b.seatNumber))
                .map((seat) => {
                  const isSelected = selectedSeatIds.includes(seat.id)
                  const isAvailable = seat.status === 'AVAILABLE'

                  return (
                    <button
                      key={seat.id}
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => onToggleSeat(seat.id)}
                      title={`Row ${seat.row}, Seat ${seat.seatNumber} (₹${seat.price})`}
                      className={`w-7 h-7 rounded-lg text-[11px] font-bold font-mono transition-all flex items-center justify-center ${
                        isSelected
                          ? 'bg-brand-500 text-white shadow-sm ring-2 ring-brand-300'
                          : isAvailable
                          ? 'bg-white border border-surface-300 text-ink-700 hover:border-brand-500 hover:text-brand-600 hover:bg-brand-50'
                          : 'bg-surface-200 text-surface-400 cursor-not-allowed opacity-60'
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : seat.seatNumber}
                    </button>
                  )
                })}
            </div>
            <span className="w-5 text-xs font-bold text-ink-500 font-mono">
              {rowLabel}
            </span>
          </div>
        ))}
      </div>

      {/* Selected Seats Chips */}
      {selectedSeatIds.length > 0 && (
        <div className="mt-4 pt-3 border-t border-surface-200 flex items-center justify-between text-xs">
          <span className="text-ink-600">
            Selected Seats: <strong className="text-ink-900">{selectedSeatIds.length}</strong>
          </span>
          <span className="text-brand-600 font-semibold font-mono">
            Seats reserved for checkout
          </span>
        </div>
      )}
    </div>
  )
}
