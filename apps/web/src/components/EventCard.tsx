import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import type { EventListItem } from '@venuvia/shared'
import { eventsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { MapPin, Calendar, Heart } from 'lucide-react'

interface EventCardProps {
  event: EventListItem
  onSaveToggle?: (eventId: string, isSaved: boolean) => void
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSaveToggle }) => {
  const { user, openAuthModal } = useAuth()
  const [isSaved, setIsSaved] = useState(event.isSaved || false)
  const [isToggling, setIsToggling] = useState(false)

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      openAuthModal('login')
      return
    }

    if (isToggling) return
    setIsToggling(true)

    try {
      const res = await eventsApi.toggleSave(event.id)
      setIsSaved(res.isSaved)
      if (onSaveToggle) {
        onSaveToggle(event.id, res.isSaved)
      }
    } catch {
      // ignore
    } finally {
      setIsToggling(false)
    }
  }

  // Format date
  const eventDate = new Date(event.startAt)
  const formattedDate = eventDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  })
  const formattedTime = eventDate.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  })

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-surface-200 overflow-hidden shadow-card hover:shadow-card-hover hover:border-brand-200/90 transition-all duration-300 ease-out hover:-translate-y-1.5 active:scale-[0.99]">
      {/* Cover Image & Category Pill */}
      <Link to={`/events/${event.slug || event.id}`} className="relative block aspect-[16/10] overflow-hidden bg-surface-100">
        <img
          src={event.coverImage}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out will-change-transform"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80'
          }}
        />

        <div className="absolute top-3 left-3 flex gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-ink-800 shadow-sm backdrop-blur-sm group-hover:bg-white transition-colors">
            {event.category}
          </span>
          {event.isFree && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500 text-white shadow-sm">
              Free
            </span>
          )}
        </div>

        {/* Favorite heart button */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          aria-label={isSaved ? 'Remove from favorites' : 'Save event'}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 hover:scale-110 ${
            isSaved
              ? 'bg-rose-50 text-rose-600 shadow-md'
              : 'bg-white/90 text-ink-600 hover:text-rose-500 hover:bg-white shadow-sm'
          }`}
        >
          <Heart className={`w-4 h-4 transition-transform ${isSaved ? 'fill-rose-500' : ''}`} />
        </button>
      </Link>

      {/* Card Content */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          {/* Date & Time */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 mb-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate} • {formattedTime}</span>
          </div>

          {/* Title */}
          <Link to={`/events/${event.slug || event.id}`} className="block">
            <h3 className="text-base font-bold text-ink-900 group-hover:text-brand-600 transition-colors line-clamp-2 leading-snug">
              {event.title}
            </h3>
          </Link>

          {/* Organizer */}
          <p className="text-xs text-ink-500 mt-1 line-clamp-1">
            By {event.organizer?.name || 'Venuvia Host'}
          </p>
        </div>

        {/* Footer: City & Price */}
        <div className="mt-4 pt-3 border-t border-surface-100 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs font-medium text-ink-600">
            <MapPin className="w-3.5 h-3.5 text-ink-400" />
            <span>{event.city}</span>
          </div>

          <div className="text-sm font-bold text-ink-900">
            {event.isFree ? (
              <span className="text-emerald-600 font-semibold text-xs uppercase tracking-wide">
                Free entry
              </span>
            ) : (
              <span className="font-mono">
                From ₹{event.lowestPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
