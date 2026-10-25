
import { useMemo, useState } from 'react'
import { events, categories } from '../data/events'
import EventGrid from '../components/EventGrid'
import Navbar from '../components/Navbar'

export default function FindEventsPage() {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All cities')
  const [category, setCategory] = useState('All events')
  const [freeOnly, setFreeOnly] = useState(false)

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        `${event.title} ${event.category} ${event.organizer}`
          .toLowerCase()
          .includes(search.toLowerCase())

      const matchesCity = city === 'All cities' || event.city === city
      const matchesCategory =
        category === 'All events' || event.category === category
      const matchesPrice = !freeOnly || event.price === 0

      return matchesSearch && matchesCity && matchesCategory && matchesPrice
    })
  }, [search, city, category, freeOnly])

  return (
    <>
      <Navbar />

      <main className="find-events-page">
        <section className="find-events-heading">
          <p className="eyebrow">DISCOVER SOMETHING NEW</p>
          <h1>Find your next experience</h1>
          <p>Explore events, meet people, and make your time count.</p>
        </section>

        <section className="find-events-filters">
          <input
            type="search"
            placeholder="Search events or organizers"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select value={city} onChange={(event) => setCity(event.target.value)}>
            <option>All cities</option>
            <option>Delhi</option>
            <option>Noida</option>
            <option>Gurugram</option>
          </select>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <label className="free-filter">
            <input
              type="checkbox"
              checked={freeOnly}
              onChange={(event) => setFreeOnly(event.target.checked)}
            />
            Free events
          </label>
        </section>

        <section className="find-events-results">
          <div className="find-events-results-heading">
            <h2>Events you might love</h2>
            <span>{filteredEvents.length} events</span>
          </div>

          <EventGrid events={filteredEvents} />
        </section>
      </main>
    </>
  )
}
