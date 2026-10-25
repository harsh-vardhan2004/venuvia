import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { UserRole } from '@venuvia/shared'
import { X, Sparkles, Mail, Lock, User, Building, ArrowRight, ShieldCheck } from 'lucide-react'

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    login,
    register,
    loginAsDemo
  } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [organizationName, setOrganizationName] = useState('')
  const [role, setRole] = useState<UserRole>(UserRole.ATTENDEE)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isAuthModalOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      if (authModalMode === 'login') {
        await login(email, password)
      } else {
        await register({
          name,
          email,
          password,
          role,
          organizationName: role === UserRole.ORGANIZER ? organizationName : undefined
        })
      }
    } catch (err: any) {
      const msg = err.response?.data?.error?.message || err.message || 'Authentication failed. Please check your credentials.'
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDemo = async (demoRole: 'attendee' | 'organizer' | 'admin') => {
    setError(null)
    setIsSubmitting(true)
    try {
      await loginAsDemo(demoRole)
    } catch (err: any) {
      setError(err.message || 'Demo login failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-surface-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-brand-500 text-white font-bold flex items-center justify-center text-sm shadow-sm">
              v.
            </span>
            <span className="font-bold text-xl tracking-tight text-ink-900 brand-font">Venuvia</span>
          </div>
          <button
            onClick={closeAuthModal}
            className="p-1.5 text-ink-500 hover:text-ink-900 rounded-full hover:bg-surface-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-surface-200 px-6 mt-3">
          <button
            onClick={() => { setAuthModalMode('login'); setError(null) }}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-all ${
              authModalMode === 'login'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-800'
            }`}
          >
            Sign in
          </button>
          <button
            onClick={() => { setAuthModalMode('register'); setError(null) }}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-all ${
              authModalMode === 'register'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-800'
            }`}
          >
            Create account
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {authModalMode === 'register' && (
              <>
                {/* Role Switcher */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-surface-100 rounded-xl text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setRole(UserRole.ATTENDEE)}
                    className={`py-2 rounded-lg transition-all ${
                      role === UserRole.ATTENDEE
                        ? 'bg-white shadow-sm text-ink-900 font-semibold'
                        : 'text-ink-600 hover:text-ink-900'
                    }`}
                  >
                    Attendee
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole(UserRole.ORGANIZER)}
                    className={`py-2 rounded-lg transition-all ${
                      role === UserRole.ORGANIZER
                        ? 'bg-white shadow-sm text-brand-600 font-semibold'
                        : 'text-ink-600 hover:text-ink-900'
                    }`}
                  >
                    Organizer / Host
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">Full name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-ink-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Patel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                </div>

                {role === UserRole.ORGANIZER && (
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">Organization / Brand name</label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-ink-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="e.g. Apex Music Experiences"
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-ink-700 mb-1">Email address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-ink-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                'Processing...'
              ) : (
                <>
                  <span>{authModalMode === 'login' ? 'Sign in' : 'Create Venuvia account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Instant Demo Quick Logins */}
          <div className="mt-6 pt-5 border-t border-surface-200">
            <div className="flex items-center gap-1.5 text-xs font-bold text-ink-600 mb-2.5 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>One-Click Test Profiles</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemo('attendee')}
                className="p-2 rounded-xl border border-surface-200 hover:border-brand-400 bg-surface-50 hover:bg-white text-center transition-all group"
              >
                <p className="text-xs font-semibold text-ink-800 group-hover:text-brand-600">Attendee</p>
                <p className="text-[10px] text-ink-500 mt-0.5">Aarav</p>
              </button>

              <button
                type="button"
                onClick={() => handleDemo('organizer')}
                className="p-2 rounded-xl border border-surface-200 hover:border-brand-400 bg-surface-50 hover:bg-white text-center transition-all group"
              >
                <p className="text-xs font-semibold text-ink-800 group-hover:text-brand-600">Organizer</p>
                <p className="text-[10px] text-ink-500 mt-0.5">Sunburn Live</p>
              </button>

              <button
                type="button"
                onClick={() => handleDemo('admin')}
                className="p-2 rounded-xl border border-surface-200 hover:border-brand-400 bg-surface-50 hover:bg-white text-center transition-all group"
              >
                <p className="text-xs font-semibold text-ink-800 group-hover:text-brand-600">Admin</p>
                <p className="text-[10px] text-ink-500 mt-0.5">Platform Staff</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
