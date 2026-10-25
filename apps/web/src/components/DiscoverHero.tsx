import React, { useState, type FormEvent } from 'react'
import { Hero3DCanvas } from './Hero3DCanvas'
import { INDIAN_CITIES } from '@venuvia/shared'
import { Search, MapPin, ArrowRight } from 'lucide-react'

interface DiscoverHeroProps {
  onSearch: (search: string, city: string) => void
}

export const DiscoverHero: React.FC<DiscoverHeroProps> = ({ onSearch }) => {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All cities')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(search, city)

    document.getElementById('events-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  const handleQuickCity = (cityName: string) => {
    setCity(cityName)
    onSearch(search, cityName)
    document.getElementById('events-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <section className="relative overflow-hidden pt-8 pb-14 lg:py-20 bg-gradient-to-b from-white via-surface-50 to-surface-100 border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text & Search Area */}
          <div className="lg:col-span-7 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-brand-700 text-xs font-bold tracking-wider uppercase mb-5">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span>DISCOVER LIFE OUT THERE</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ink-900 tracking-tight leading-[1.1] brand-font">
              Life happens <br />
              <span className="text-brand-500">out there.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-ink-600 max-w-xl leading-relaxed">
              Discover concerts, tech summits, cultural fests, and culinary walks across Indian cities.
              Find your people and book instant verified tickets.
            </p>

            {/* Search Bar Panel */}
            <form
              onSubmit={handleSubmit}
              className="mt-8 p-2 rounded-2xl bg-white border border-surface-300 shadow-xl flex flex-col sm:flex-row gap-2 max-w-2xl"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3 py-2 rounded-xl bg-surface-50/50">
                <Search className="w-4 h-4 text-ink-400 shrink-0" />
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-wider">
                    WHAT ARE YOU INTO?
                  </label>
                  <input
                    type="search"
                    placeholder="Music, tech, food festival..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-ink-900 focus:outline-none placeholder:text-ink-400"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-surface-50/50 sm:w-48">
                <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                <div className="flex-1">
                  <label className="block text-[10px] font-bold text-ink-400 uppercase tracking-wider">
                    WHERE?
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-ink-900 focus:outline-none cursor-pointer"
                  >
                    {INDIAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 shrink-0 group"
              >
                <span>Find events</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>

            {/* Quick city tags */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-500">
              <span className="font-semibold text-ink-700">Trending Cities:</span>
              {['Mumbai', 'Jhansi', 'Bengaluru', 'Jaipur', 'Delhi', 'Goa'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => handleQuickCity(c)}
                  className="px-2.5 py-1 rounded-full bg-white border border-surface-200 hover:border-brand-500 hover:text-brand-600 transition-colors font-medium text-ink-600"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Right 3D Interactive Scene */}
          <div className="lg:col-span-5 relative w-full h-[360px] sm:h-[420px] lg:h-[480px] flex items-center justify-center">
            <div className="w-full h-full">
              <Hero3DCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default DiscoverHero
