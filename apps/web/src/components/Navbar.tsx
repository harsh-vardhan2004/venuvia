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

export const Navbar: React.FC = () => {
  const { user, logout, openAuthModal } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState('All cities')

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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand & City Dropdown */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group" aria-label="Venuvia Home">
            <span className="w-9 h-9 rounded-xl bg-brand-500 text-white font-bold flex items-center justify-center text-base shadow-sm group-hover:bg-brand-600 transition-colors">
              v.
            </span>
            <span className="font-bold text-2xl tracking-tight text-ink-900 brand-font">
              Venuvia
            </span>
          </Link>

          {/* Quick City Selector */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-100 border border-surface-200 text-xs font-semibold text-ink-700 hover:border-surface-300 transition-colors">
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

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-ink-700">
          <Link
            to="/events"
            className={`relative py-1 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
              location.pathname === '/events'
                ? 'text-brand-600 font-bold after:w-full'
                : 'after:w-0 hover:after:w-full'
            }`}
          >
            Explore
          </Link>

          <Link
            to="/organizer/events/new"
            className={`group flex items-center gap-1.5 relative py-1 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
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
            className={`relative py-1 transition-colors hover:text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-500 after:transition-all after:duration-300 ${
              location.pathname === '/account'
                ? 'text-brand-600 font-bold after:w-full'
                : 'after:w-0 hover:after:w-full'
            }`}
          >
            My Tickets
          </Link>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pl-3 rounded-full border border-surface-200 hover:border-surface-300 bg-surface-50 hover:bg-white transition-all text-sm font-medium text-ink-800"
              >
                <span className="max-w-[120px] truncate">{user.name}</span>
                <span className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-ink-400 mr-1" />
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
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-4 py-2 text-sm font-semibold text-ink-700 hover:text-ink-900 transition-colors"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-sm hover:shadow transition-all"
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
