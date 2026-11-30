import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { INDIAN_CITIES } from '@venuvia/shared'
import {
  Search,
  MapPin,
  Ticket,
  Heart,
  PlusCircle,
  LayoutDashboard,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronDown,
  User
} from 'lucide-react'

const GoogleIcon = () => (
  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.97 0 12s.45 3.84 1.25 5.42l4.03-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
)

export const Navbar: React.FC = () => {
  const { user, logout, openAuthModal } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState('All cities')
  const [searchQuery, setSearchQuery] = useState('')

  const handleCityChange = (city: string) => {
    setSelectedCity(city)
    if (city === 'All cities') {
      navigate('/events')
    } else {
      navigate(`/events?city=${encodeURIComponent(city)}`)
    }
  }

  const isOrganizer = user?.role === 'ORGANIZER' || user?.role === 'ADMIN'
  const isAdmin = user?.role === 'ADMIN'

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-surface-200 shadow-2xs">
      <div className="max-w-[1536px] w-full mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand & City Dropdown */}
        <div className="flex items-center gap-5 shrink-0">
          <Link to="/" className="flex items-center gap-2.5 group" aria-label="Venuvia Home">
            <span className="w-10 h-10 rounded-xl bg-brand-500 text-white font-extrabold flex items-center justify-center text-lg shadow-sm group-hover:bg-brand-600 transition-colors">
              v.
            </span>
            <span className="font-extrabold text-2xl tracking-tight text-ink-900 brand-font">
              Venuvia
            </span>
          </Link>

          {/* Quick City Selector */}
          <div className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-100 border border-surface-200 text-xs font-semibold text-ink-700 hover:border-surface-300 transition-colors shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-brand-500" />
            <select
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="bg-transparent border-none text-xs font-semibold text-ink-800 focus:outline-none cursor-pointer pr-1"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center Search Bar */}
        <div className="hidden md:flex flex-1 max-w-lg mx-2 lg:mx-4">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (searchQuery.trim()) {
                navigate(`/events?q=${encodeURIComponent(searchQuery.trim())}`)
              }
            }}
            className="w-full relative"
          >
            <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search concerts, festivals, conferences..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-surface-200 bg-surface-50 hover:bg-white focus:bg-white text-xs sm:text-sm text-ink-800 placeholder-ink-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15 transition-all shadow-2xs"
            />
          </form>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-ink-700 shrink-0">
          <Link
            to="/events"
            className={`relative py-1.5 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
              location.pathname === '/events'
                ? 'text-brand-600 font-bold after:w-full'
                : 'after:w-0 hover:after:w-full'
            }`}
          >
            Explore
          </Link>

          <Link
            to="/organizer/events/new"
            className={`group flex items-center gap-1.5 relative py-1.5 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
              location.pathname.startsWith('/organizer/events/new')
                ? 'text-brand-600 font-bold after:w-full'
                : 'after:w-0 hover:after:w-full'
            }`}
          >
            <PlusCircle className="w-4 h-4 text-brand-500 group-hover:rotate-90 transition-transform duration-300" />
            <span>Host an Event</span>
          </Link>

          <Link
            to="/account"
            className={`relative py-1.5 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
              location.pathname === '/account'
                ? 'text-brand-600 font-bold after:w-full'
                : 'after:w-0 hover:after:w-full'
            }`}
          >
            My Tickets
          </Link>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2.5 p-2 pl-3.5 rounded-full border border-surface-200 hover:border-surface-300 bg-surface-50 hover:bg-white transition-all text-sm font-medium text-ink-800 shadow-2xs"
              >
                <span className="max-w-[140px] truncate font-semibold">{user.name}</span>
                <span className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs shadow-inner">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <ChevronDown className="w-4 h-4 text-ink-400 mr-1" />
              </button>

              {/* User Dropdown */}
              {isUserDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-surface-200 shadow-dropdown py-2 z-50 animate-fade-in"
                  onClick={() => setIsUserDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-surface-100">
                    <p className="text-xs font-semibold text-ink-900 truncate">{user.name}</p>
                    <p className="text-[11px] text-ink-500 truncate">{user.email}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-brand-50 text-brand-600">
                      {user.role}
                    </span>
                  </div>

                  <Link
                    to="/account"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-ink-700 hover:bg-surface-50 hover:text-ink-900"
                  >
                    <Ticket className="w-4 h-4 text-brand-500" />
                    <span>My Tickets & Orders</span>
                  </Link>

                  <Link
                    to="/account?tab=saved"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-ink-700 hover:bg-surface-50 hover:text-ink-900"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>Saved Events</span>
                  </Link>

                  {isOrganizer && (
                    <Link
                      to="/organizer"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-ink-700 hover:bg-surface-50 hover:text-brand-600"
                    >
                      <LayoutDashboard className="w-4 h-4 text-brand-500" />
                      <span>Organizer Portal</span>
                    </Link>
                  )}

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-ink-700 hover:bg-surface-50 hover:text-indigo-600"
                    >
                      <Shield className="w-4 h-4 text-indigo-500" />
                      <span>Admin Oversight</span>
                    </Link>
                  )}

                  <div className="border-t border-surface-100 my-1" />

                  <button
                    type="button"
                    onClick={() => logout()}
                    className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="hidden sm:flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-surface-300 hover:border-surface-400 bg-white hover:bg-surface-50 text-ink-800 text-xs font-bold shadow-xs transition-all hover:shadow"
              >
                <GoogleIcon />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-4 py-2.5 text-sm font-semibold text-ink-700 hover:text-ink-900 transition-colors"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-sm hover:shadow-md transition-all"
              >
                Sign up
              </button>
            </div>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-ink-600 hover:text-ink-900"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-200 bg-white px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center gap-2 p-2 rounded-xl bg-surface-100">
            <MapPin className="w-4 h-4 text-brand-500" />
            <span className="text-xs font-semibold text-ink-600">Select City:</span>
            <select
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="bg-transparent text-xs font-bold text-ink-900 focus:outline-none flex-1"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <Link
            to="/events"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-ink-800 rounded-lg hover:bg-surface-50"
          >
            Explore Events
          </Link>

          <Link
            to="/organizer/events/new"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-brand-600 rounded-lg hover:bg-brand-50"
          >
            Host an Event
          </Link>

          <Link
            to="/account"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-ink-800 rounded-lg hover:bg-surface-50"
          >
            My Tickets
          </Link>

          {isOrganizer && (
            <Link
              to="/organizer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-ink-800 rounded-lg hover:bg-surface-50"
            >
              Organizer Dashboard
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-indigo-600 rounded-lg hover:bg-indigo-50"
            >
              Admin Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  )
}
