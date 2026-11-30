import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { EventGrid } from '../components/EventGrid'
import { AuthModal } from '../components/AuthModal'
import { eventsApi } from '../lib/api'
import { INDIAN_CITIES, EVENT_CATEGORIES, EventFormat } from '@venuvia/shared'
import type { EventListItem } from '@venuvia/shared'
import { Search, MapPin, Filter, X, Calendar, Sparkles, ArrowUpDown } from 'lucide-react'
import { staggerCardsOnScroll } from '../lib/animations'

export const FindEventsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const qParam = searchParams.get('q') || ''
  const cityParam = searchParams.get('city') || 'All cities'
  const categoryParam = searchParams.get('category') || 'All events'
  const dateRangeParam = searchParams.get('dateRange') || 'all'
  const freeOnlyParam = searchParams.get('freeOnly') === 'true'
  const formatParam = (searchParams.get('format') as EventFormat) || undefined
  const sortByParam = searchParams.get('sortBy') || 'upcoming'

  const [events, setEvents] = useState<EventListItem[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // Local state for immediate typing before commit
  const [searchInput, setSearchInput] = useState(qParam)

  const updateParam = (key: string, value: string | boolean | undefined) => {
    const next = new URLSearchParams(searchParams)
    if (value === undefined || value === '' || value === 'All cities' || value === 'All events' || value === false || value === 'all') {
      next.delete(key)
    } else {
      next.set(key, String(value))
    }
    setSearchParams(next)
  }

  const fetchFilteredEvents = async () => {
    setIsLoading(true)
    try {
      const res = await eventsApi.list({
        q: qParam || undefined,
        city: cityParam !== 'All cities' ? cityParam : undefined,
        category: categoryParam !== 'All events' ? categoryParam : undefined,
        dateRange: dateRangeParam !== 'all' ? (dateRangeParam as any) : undefined,
        freeOnly: freeOnlyParam || undefined,
        format: formatParam,
        sortBy: sortByParam as any,
        limit: 24
      })
      setEvents(res.items || [])
      setTotalCount(res.total || 0)
    } catch (err) {
      console.error('Failed to query events:', err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchFilteredEvents()
  }, [searchParams])

  useEffect(() => {
    if (!isLoading && events.length > 0) {
      staggerCardsOnScroll('#find-events-grid-container', 'article', { stagger: 0.04 })
    }
  }, [isLoading, events])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateParam('q', searchInput.trim())
  }

  const resetAllFilters = () => {
    setSearchInput('')
    setSearchParams(new URLSearchParams())
  }

  const activeFilterCount =
    (qParam ? 1 : 0) +
    (cityParam !== 'All cities' ? 1 : 0) +
    (categoryParam !== 'All events' ? 1 : 0) +
    (dateRangeParam !== 'all' ? 1 : 0) +
    (freeOnlyParam ? 1 : 0) +
    (formatParam ? 1 : 0)

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Header Bar */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-ink-900 brand-font mb-4">
            Find your next experience
          </h1>

          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-3.5" />
              <input
                type="search"
                placeholder="Search by event title, performer, keywords..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-surface-300 bg-white text-sm font-medium focus:border-brand-500 focus:outline-none shadow-sm"
              />
            </div>

            <div className="flex gap-2">
              <div className="relative">
                <MapPin className="w-4 h-4 text-brand-500 absolute left-3 top-3.5" />
                <select
                  value={cityParam}
                  onChange={(e) => updateParam('city', e.target.value)}
                  className="pl-9 pr-8 py-3 rounded-xl border border-surface-300 bg-white text-xs font-bold text-ink-800 focus:border-brand-500 focus:outline-none shadow-sm cursor-pointer"
                >
                  {INDIAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-sm transition-all"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Filter Controls Row */}
        <div className="p-4 rounded-2xl bg-white border border-surface-200 shadow-sm mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-ink-500 mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Category:
              </span>
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => updateParam('category', cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    categoryParam === cat
                      ? 'bg-brand-500 text-white'
                      : 'bg-surface-100 text-ink-700 hover:bg-surface-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort by */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-400" />
              <select
                value={sortByParam}
                onChange={(e) => updateParam('sortBy', e.target.value)}
                className="bg-surface-100 border-none text-xs font-semibold text-ink-800 py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer"
              >
                <option value="upcoming">Upcoming first</option>
                <option value="popular">Most popular</option>
              </select>
            </div>
          </div>

          {/* Date, Format & Free Toggle */}
          <div className="pt-3 border-t border-surface-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-ink-500 flex items-center gap-1 mr-1">
                <Calendar className="w-3.5 h-3.5" /> Date:
              </span>
              {[
                { label: 'Any date', value: 'all' },
                { label: 'Today', value: 'today' },
                { label: 'Tomorrow', value: 'tomorrow' },
                { label: 'This weekend', value: 'this_weekend' },
                { label: 'This month', value: 'this_month' }
              ].map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => updateParam('dateRange', d.value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    dateRangeParam === d.value
                      ? 'bg-ink-900 text-white font-bold'
                      : 'bg-surface-100 text-ink-600 hover:bg-surface-200'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={freeOnlyParam}
                  onChange={(e) => updateParam('freeOnly', e.target.checked)}
                  className="rounded text-brand-500 focus:ring-brand-400"
                />
                <span>Free events only</span>
              </label>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset all</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Count Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-semibold text-ink-700">
            Showing <strong className="text-ink-900">{totalCount}</strong> event{totalCount === 1 ? '' : 's'}
            {cityParam !== 'All cities' && ` in ${cityParam}`}
          </p>
        </div>

        {/* Real Events Grid */}
        <div id="find-events-grid-container">
          <EventGrid
            events={events}
            isLoading={isLoading}
            onClearFilters={resetAllFilters}
          />
        </div>
      </main>

      <footer className="bg-white border-t border-surface-200 py-8 text-center text-xs text-ink-500">
        © 2026 Venuvia India • Real-time event ticketing & discovery
      </footer>
    </div>
  )
}
export default FindEventsPage
