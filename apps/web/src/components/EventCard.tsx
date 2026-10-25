
import type { EventItem } from '../data/events'

type EventCardProps = {
  event: EventItem
}

export default function EventCard({ event }: EventCardProps) {
  const formattedDate = event.date

  return (
    <article className="event-card">
      <div className="event-card-image">
        <img src={event.image} alt={event.title} loading="lazy" />

        <span className="event-category">
          {event.category}
        </span>

        <button
          className="favorite-button"
          type="button"
          aria-label={`Add ${event.title} to favorites`}
          onClick={() => alert('Favorites will be available soon!')}
        >
          ♡
        </button>
      </div>

      <div className="event-card-content">
        <p className="event-date">{formattedDate}</p>

        <h3 className="event-title">{event.title}</h3>

        <p className="event-organizer">
          By {event.organizer}
        </p>

        <div className="event-card-footer">
          <span className="event-city">
            {event.city}
          </span>

          <span className="event-price">
            {event.price === 0
              ? 'Free'
              : `₹${event.price}`}
          </span>
        </div>
      </div>
    </article>
  )
}
