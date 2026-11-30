import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Sparkles, ArrowRight, Music, Cpu, Compass, Users } from 'lucide-react'

interface CityHotspot {
  id: string
  name: string
  state: string
  // SVG coordinates on 600x680 canvas
  x: number
  y: number
  eventsCount: number
  trendingGenre: string
  icon: 'music' | 'tech' | 'heritage' | 'festival'
  sampleHighlight: string
}

const CITY_HOTSPOTS: CityHotspot[] = [
  {
    id: 'delhi',
    name: 'Delhi',
    state: 'NCR',
    x: 235,
    y: 195,
    eventsCount: 6,
    trendingGenre: 'Heritage & Food Walks',
    icon: 'heritage',
    sampleHighlight: 'Qutub International Sufi & Dastangoi'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    x: 185,
    y: 235,
    eventsCount: 4,
    trendingGenre: 'Royal Arts & Literature',
    icon: 'heritage',
    sampleHighlight: 'Amber Fort Astronomy & Craft Fairs'
  },
  {
    id: 'jhansi',
    name: 'Jhansi',
    state: 'Uttar Pradesh',
    x: 260,
    y: 285,
    eventsCount: 2,
    trendingGenre: 'Fort Melodies & Folk Music',
    icon: 'music',
    sampleHighlight: 'Jhansi Fort Classical Sitar Recitals'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    x: 140,
    y: 415,
    eventsCount: 8,
    trendingGenre: 'EDM, Theatre & Indie Gigs',
    icon: 'music',
    sampleHighlight: 'Sunburn Arena, NMACC & Bandra Fort'
  },
  {
    id: 'pune',
    name: 'Pune',
    state: 'Maharashtra',
    x: 175,
    y: 440,
    eventsCount: 2,
    trendingGenre: 'Indie Rock & AI Meetups',
    icon: 'festival',
    sampleHighlight: 'High Spirits Cafe Indie Rock Sessions'
  },
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    x: 155,
    y: 525,
    eventsCount: 5,
    trendingGenre: 'Beach Reggae & Sunsets',
    icon: 'festival',
    sampleHighlight: 'Anjuna Beach Trance & Sunset Sessions'
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    x: 230,
    y: 550,
    eventsCount: 4,
    trendingGenre: 'AI & Developer Summits',
    icon: 'tech',
    sampleHighlight: 'India AI & Agentic Architecture Summit'
  }
]

export const IndiaHotspotMap: React.FC = () => {
  const navigate = useNavigate()
  const [activeCity, setActiveCity] = useState<CityHotspot>(CITY_HOTSPOTS[3]) // Default Mumbai or Bengaluru

  const handleCityClick = (cityName: string) => {
    navigate(`/events?city=${encodeURIComponent(cityName)}`)
  }

  return (
    <section className="relative overflow-hidden py-16 bg-gradient-to-b from-white via-surface-50 to-white border-y border-surface-200">
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-400/5 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Real-Time Geographic Activity</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900 brand-font tracking-tight">
              India Live Event Hotspots
            </h2>
            <p className="mt-2 text-sm text-ink-600 max-w-xl">
              Explore live cultural festivals, concerts, and tech conferences across metropolitan hubs with interactive radar hotspots.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-ink-600 bg-white p-2 rounded-2xl border border-surface-200 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>7 Metropolitan Clusters Active Today</span>
          </div>
        </div>

        {/* Interactive Grid: SVG Map Left, Glassmorphic Active City Card Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Map Vector Stage */}
          <div className="lg:col-span-7 relative flex items-center justify-center p-4 sm:p-8 rounded-3xl bg-surface-100/70 border border-surface-200 shadow-inner overflow-hidden">
            <svg
              viewBox="0 0 500 640"
              className="w-full max-w-[420px] h-auto drop-shadow-md select-none"
              style={{ filter: 'drop-shadow(0px 8px 16px rgba(20,20,22,0.06))' }}
            >
              {/* Stylized vector geometry of Indian Peninsula & Regions */}
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#F4F3EE" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Simplified Artistic Silhouette of India */}
              <path
                d="M 210 40 
                   C 230 45, 270 55, 280 80 
                   C 290 100, 310 120, 305 150 
                   C 320 160, 360 170, 375 190 
                   C 390 210, 440 220, 460 250 
                   C 450 270, 410 275, 385 285 
                   C 365 295, 335 290, 320 320 
                   C 310 340, 320 380, 300 420 
                   C 285 450, 270 480, 260 520 
                   C 250 560, 240 600, 220 620 
                   C 210 600, 195 560, 185 520 
                   C 170 480, 155 450, 140 400 
                   C 125 360, 120 320, 100 300 
                   C 75 290, 60 260, 75 240 
                   C 95 220, 130 220, 150 190 
                   C 170 160, 180 120, 190 80 
                   Z"
                fill="url(#mapGradient)"
                stroke="#E2E0D8"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* State boundary decorative contour rings */}
              <path
                d="M 150 190 Q 235 220 320 200"
                stroke="#EAE9E3"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 120 320 Q 220 360 300 360"
                stroke="#EAE9E3"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <path
                d="M 140 430 Q 220 450 280 460"
                stroke="#EAE9E3"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />

              {/* City Hotspot Nodes */}
              {CITY_HOTSPOTS.map((city) => {
                const isActive = activeCity.id === city.id

                return (
                  <g
                    key={city.id}
                    className="cursor-pointer transition-transform duration-300"
                    onMouseEnter={() => setActiveCity(city)}
                    onClick={() => handleCityClick(city.name)}
                  >
                    {/* Pulsing radar wave rings */}
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={isActive ? "20" : "14"}
                      fill="none"
                      stroke="#FF5A1F"
                      strokeWidth="1.5"
                      className="animate-ping origin-center opacity-60"
                      style={{ transformOrigin: `${city.x}px ${city.y}px` }}
                    />

                    {/* Outer glowing halo */}
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r={isActive ? "10" : "7"}
                      fill={isActive ? "#FF5A1F" : "#FF7D4A"}
                      className="transition-all duration-300 shadow-lg"
                      opacity={isActive ? "0.9" : "0.75"}
                    />

                    {/* Core pin center */}
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="3.5"
                      fill="#FFFFFF"
                    />

                    {/* City Label Tag */}
                    <text
                      x={city.x + 12}
                      y={city.y + 4}
                      fill={isActive ? "#141416" : "#5A6072"}
                      fontSize={isActive ? "13" : "11"}
                      fontWeight={isActive ? "800" : "600"}
                      fontFamily="Space Grotesk, sans-serif"
                      className="transition-all duration-200 pointer-events-none drop-shadow-sm"
                    >
                      {city.name}
                    </text>
                  </g>
                )
              })}
            </svg>

            {/* Instruction tooltip badge */}
            <div className="absolute bottom-4 left-6 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-surface-200 text-[11px] font-semibold text-ink-600 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
              <span>Hover over or click any node to explore gigs</span>
            </div>
          </div>

          {/* Right: Glassmorphic Active City Details Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-7 rounded-3xl bg-white border border-surface-200 shadow-xl relative overflow-hidden transition-all duration-300">
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-36 h-36 rounded-full bg-brand-500/10 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-brand-50 text-brand-600">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-2xl font-extrabold text-ink-900 brand-font leading-tight">
                        {activeCity.name}
                      </h3>
                      <p className="text-xs text-ink-500 font-medium">{activeCity.state}, India</p>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {activeCity.eventsCount} Events Available
                  </span>
                </div>

                {/* City Highlights & Trend */}
                <div className="p-4 rounded-2xl bg-surface-50 border border-surface-200/80 space-y-3 mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-ink-400 uppercase tracking-wider block">
                      TRENDING SCENE
                    </span>
                    <p className="font-bold text-sm text-ink-900 mt-0.5 flex items-center gap-1.5">
                      {activeCity.icon === 'tech' ? (
                        <Cpu className="w-4 h-4 text-brand-500" />
                      ) : (
                        <Music className="w-4 h-4 text-brand-500" />
                      )}
                      <span>{activeCity.trendingGenre}</span>
                    </p>
                  </div>

                  <div className="pt-2 border-t border-surface-200/60">
                    <span className="text-[10px] font-bold text-ink-400 uppercase tracking-wider block">
                      FEATURED HEADLINER
                    </span>
                    <p className="text-xs font-semibold text-brand-700 mt-0.5">
                      {activeCity.sampleHighlight}
                    </p>
                  </div>
                </div>

                {/* 1-Click Action to Filter/Navigate */}
                <button
                  type="button"
                  onClick={() => handleCityClick(activeCity.name)}
                  className="w-full py-3.5 px-5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Explore All {activeCity.eventsCount} {activeCity.name} Events</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Quick city switcher pills */}
            <div className="p-4 rounded-2xl bg-white border border-surface-200 shadow-sm">
              <span className="text-[10px] font-bold text-ink-400 uppercase tracking-wider block mb-2.5">
                QUICK REGIONAL SWITCHER
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CITY_HOTSPOTS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCity(c)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeCity.id === c.id
                        ? 'bg-ink-900 text-white shadow-sm'
                        : 'bg-surface-100 hover:bg-surface-200 text-ink-700'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default IndiaHotspotMap
