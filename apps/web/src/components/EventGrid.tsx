
import type { EventItem } from '../data/events'
import EventCard from './EventCard'

type EventGridProps = {
  events: EventItem[]
}

export default function EventGrid({ events }: EventGridProps) {
  if (events.length === 0) {
    return (
      <div className="empty-state">
        <h3>No events found</h3>
        <p>
          Try changing your search or filters to discover more events.
        </p>
      </div>
    )
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}
