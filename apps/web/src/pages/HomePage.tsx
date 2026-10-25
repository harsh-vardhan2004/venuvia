
import { useMemo, useState } from 'react'
import Navbar from '../components/Navbar'
import DiscoverHero from '../components/DiscoverHero'
import CategorySection from '../components/CategorySection'
import EventGrid from '../components/EventGrid'
import { events } from '../data/events'

export default function HomePage() {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All cities')
  const [category, setCategory] = useState('All events')
  const [freeOnly, setFreeOnly] = useState(false)

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const query = search.trim().toLowerCase()

      const matchesSearch =
        query === '' ||
        event.title.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query) ||
        event.city.toLowerCase().includes(query)

      const matchesCity =
        city === 'All cities' || event.city === city

      const matchesCategory =
        category === 'All events' || event.category === category

      const matchesPrice = !freeOnly || event.price === 0

      return (
        matchesSearch &&
        matchesCity &&
        matchesCategory &&
        matchesPrice
      )
    })
  }, [search, city, category, freeOnly])

  function handleSearch(newSearch: string, newCity: string) {
    setSearch(newSearch)
    setCity(newCity)
    setCategory('All events')
  }

  function resetFilters() {
    setSearch('')
    setCity('All cities')
    setCategory('All events')
    setFreeOnly(false)
  }

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <DiscoverHero onSearch={handleSearch} />

        <section className="discovery-section">
          <CategorySection
            selectedCategory={category}
            onCategoryChange={setCategory}
          />

          <div className="event-toolbar">
            <div>
              <p className="section-eyebrow">CURATED FOR YOU</p>
              <h2>Upcoming events</h2>
              <p className="event-count">
                {filteredEvents.length} events to explore
              </p>
            </div>

            <label className="free-filter">
              <input
                type="checkbox"
                checked={freeOnly}
                onChange={(event) => setFreeOnly(event.target.checked)}
              />
              <span>Free events only</span>
            </label>
          </div>

          <div id="event-grid">
            <EventGrid events={filteredEvents} />
          </div>

          {filteredEvents.length > 0 && (
            <button
              className="reset-filters-button"
              type="button"
              onClick={resetFilters}
            >
              Clear all filters
            </button>
          )}
        </section>

        <section className="host-banner" id="organize">
          <div>
            <p className="section-eyebrow">HAVE SOMETHING TO SHARE?</p>
            <h2>Make it an event.</h2>
            <p>
              Bring people together around something you love.
              Your next great gathering starts here.
            </p>
          </div>

          <a href="mailto:hello@venuvia.example">
            Become an organizer <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <a className="brand" href="#discover">
          <span className="brand-mark">v.</span>
          <span className="brand-name">venuvia</span>
        </a>

        <p>Find your people. Find your thing.</p>
        <span>© 2026 Venuvia</span>
      </footer>
    </div>
  )
}
