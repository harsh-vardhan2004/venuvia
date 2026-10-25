import React from 'react'
import type { EventListItem } from '@venuvia/shared'
import { EventCard } from './EventCard'
import { CalendarX, Sparkles } from 'lucide-react'

interface EventGridProps {
  events: EventListItem[]
  onClearFilters?: () => void
  isLoading?: boolean
}

export const EventGrid: React.FC<EventGridProps> = ({
  events,
  onClearFilters,
  isLoading
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="rounded-2xl bg-white border border-surface-200 overflow-hidden shadow-sm animate-pulse">
            <div className="aspect-[16/10] bg-surface-200" />
            <div className="p-5 space-y-3">
              <div className="w-24 h-3 bg-surface-200 rounded" />
              <div className="w-full h-5 bg-surface-200 rounded" />
              <div className="w-2/3 h-4 bg-surface-200 rounded" />
              <div className="pt-3 border-t border-surface-100 flex justify-between">
                <div className="w-16 h-3 bg-surface-200 rounded" />
                <div className="w-16 h-4 bg-surface-200 rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="py-16 text-center bg-white rounded-3xl border border-surface-200 p-8 shadow-sm max-w-xl mx-auto my-6">
        <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center mx-auto mb-4">
          <CalendarX className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-ink-900 brand-font">No events found</h3>
        <p className="text-sm text-ink-600 mt-1 max-w-md mx-auto">
          We couldn't find any events matching your selected filters. Try searching a different city or clearing your keywords.
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-5 px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs transition-all shadow-sm inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Reset all filters</span>
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
export default EventGrid
