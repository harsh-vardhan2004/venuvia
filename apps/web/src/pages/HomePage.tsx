import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { DiscoverHero } from '../components/DiscoverHero'
import { CategorySection } from '../components/CategorySection'
import { EventGrid } from '../components/EventGrid'
import { AuthModal } from '../components/AuthModal'
import { eventsApi } from '../lib/api'
import type { EventListItem } from '@venuvia/shared'
import { Sparkles, ArrowRight, ShieldCheck, Zap, Ticket } from 'lucide-react'
import { revealOnScroll, staggerCardsOnScroll } from '../lib/animations'
import { IndiaHotspotMap } from '../components/IndiaHotspotMap'

export const HomePage: React.FC = () => {
  const navigate = useNavigate()
  const [events, setEvents] = useState<EventListItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All cities')
  const [category, setCategory] = useState('All events')
  const [freeOnly, setFreeOnly] = useState(false)

  // Fetch events from real backend
  const fetchEvents = async () => {
    setIsLoading(true)
    try {
      const res = await eventsApi.list({
        q: search || undefined,
        city: city !== 'All cities' ? city : undefined,
        category: category !== 'All events' ? category : undefined,
        freeOnly: freeOnly || undefined,
        limit: 16
      })
      setEvents(res.items || [])
    } catch (err) {
      console.error('Failed to fetch events from backend:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [search, city, category, freeOnly])

  // Scroll animations for dynamic event cards
  useEffect(() => {
    if (!isLoading && events.length > 0) {
      staggerCardsOnScroll('#events-grid-container', 'article', { stagger: 0.05 })
    }
  }, [isLoading, events])

  // Scroll animations for static sections
  useEffect(() => {
    revealOnScroll('#events-heading-row')
    revealOnScroll('#cities-heading-row')
    staggerCardsOnScroll('#cities-grid-container', '.city-card', { stagger: 0.07 })
    revealOnScroll('#organizer-cta-card', { y: 25 })
  }, [])

  const handleSearch = (newSearch: string, newCity: string) => {
    setSearch(newSearch)
    setCity(newCity)
    setCategory('All events')
  }

  const resetFilters = () => {
    setSearch('')
    setCity('All cities')
    setCategory('All events')
    setFreeOnly(false)
  }

  const handleCityCardClick = (cityName: string) => {
    navigate(`/events?city=${encodeURIComponent(cityName)}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1">
        {/* Interactive 3D Hero */}
        <DiscoverHero onSearch={handleSearch} />

        {/* Discovery Marketplace Section */}
        <section id="events-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-20">
          {/* Categories Horizontal Bar */}
          <div className="mb-8">
            <CategorySection
              selectedCategory={category}
              onCategoryChange={setCategory}
            />
          </div>

          {/* Section Toolbar */}
          <div id="events-heading-row" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-surface-200">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
                CURATED FOR YOU
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-1">
                Upcoming events
              </h2>
              <p className="text-xs text-ink-500 mt-1">
                {events.length} event{events.length === 1 ? '' : 's'} available in{' '}
                <span className="font-semibold text-ink-800">{city}</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-surface-300 bg-white cursor-pointer select-none text-xs font-semibold text-ink-700 hover:border-brand-500 transition-colors">
                <input
                  type="checkbox"
                  checked={freeOnly}
                  onChange={(e) => setFreeOnly(e.target.checked)}
                  className="rounded text-brand-500 focus:ring-brand-400"
                />
                <span>Free events only</span>
              </label>

              {(search || city !== 'All cities' || category !== 'All events' || freeOnly) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* Real Events Grid */}
          <div id="events-grid-container">
            <EventGrid
              events={events}
              isLoading={isLoading}
              onClearFilters={resetFilters}
            />
          </div>

          {/* View All Button */}
          {events.length > 0 && (
            <div className="mt-10 text-center">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-surface-50 border border-surface-300 text-ink-800 font-semibold text-sm shadow-sm transition-all hover:border-brand-500 hover:text-brand-600 hover:shadow"
              >
                <span>Browse All Events</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        {/* Interactive Animated India Event Hotspot Map */}
        <IndiaHotspotMap />

        {/* Featured Indian Cities Explorer */}
        <section className="bg-white border-y border-surface-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div id="cities-heading-row" className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-600">
                  EXPAND YOUR HORIZONS
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-1">
                  Discover events by city
                </h2>
              </div>
              <Link
                to="/events"
                className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 hover:translate-x-0.5 transition-transform"
              >
                <span>View all cities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div id="cities-grid-container" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: 'Mumbai', eventsCount: 'EDM & Nightlife', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&auto=format&fit=crop&q=80' },
                { name: 'Bengaluru', eventsCount: 'AI & Developer Summits', image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=600&auto=format&fit=crop&q=80' },
                { name: 'Delhi', eventsCount: 'Heritage & Food Walks', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&auto=format&fit=crop&q=80' },
                { name: 'Jhansi', eventsCount: 'Fort Melodies & Heritage', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80' },
                { name: 'Jaipur', eventsCount: 'Literature & Royal Arts', image: 'https://images.unsplash.com/photo-1603228254119-e6a4d095dc59?w=600&auto=format&fit=crop&q=80' },
                { name: 'Goa', eventsCount: 'Beach Reggae & Festivals', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=80' }
              ].map((c) => (
                <div
                  key={c.name}
                  onClick={() => handleCityCardClick(c.name)}
                  className="city-card group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent p-4 flex flex-col justify-end text-white">
                    <h4 className="font-bold text-base leading-tight group-hover:text-brand-300 transition-colors">{c.name}</h4>
                    <p className="text-[11px] text-white/80 mt-0.5">{c.eventsCount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organizer Call To Action Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div id="organizer-cta-card" className="relative rounded-3xl bg-gradient-to-r from-ink-900 via-ink-800 to-ink-900 text-white p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-xl">
              <span className="px-3 py-1 rounded-full bg-brand-500/20 border border-brand-400/30 text-brand-400 text-xs font-bold tracking-wider uppercase inline-block mb-4">
                HAVE SOMETHING TO SHARE?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold brand-font leading-tight">
                Make it an event.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-300 leading-relaxed">
                Bring people together around music, code, food, or community.
                Venuvia provides complete organizer ticketing, seat maps, QR-checkin, and instant payouts.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/organizer/events/new"
                  className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2 group"
                >
                  <span>Create an event now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/organizer"
                  className="px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-colors hover:-translate-y-0.5"
                >
                  Organizer Dashboard
                </Link>
              </div>
            </div>

            {/* Subtle decorative background graphic */}
            <div className="absolute -right-10 -bottom-10 w-96 h-96 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-surface-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-brand-500 text-white font-bold flex items-center justify-center text-xs">
              v.
            </span>
            <span className="font-bold text-lg text-ink-900 brand-font">venuvia</span>
            <span className="text-xs text-ink-400 ml-2">Find your people. Find your thing.</span>
          </div>

          <div className="flex items-center gap-6 text-xs font-medium text-ink-600">
            <Link to="/events" className="hover:text-brand-600">Explore Events</Link>
            <Link to="/organizer" className="hover:text-brand-600">For Organizers</Link>
            <Link to="/account" className="hover:text-brand-600">My Tickets</Link>
            <span>© 2026 Venuvia India</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
export default HomePage
