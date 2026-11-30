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
        await login(email.trim(), password)
      } else {
        await register({
          name: name.trim(),
          email: email.trim(),
          password,
          role,
          organizationName: role === UserRole.ORGANIZER ? organizationName.trim() : undefined
        })
      }
    } catch (err: any) {
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError('Cannot connect to Venuvia backend at http://localhost:5001. Please ensure the API server is running.')
      } else {
        const msg = err.response?.data?.error?.message || err.response?.data?.message || err.message || 'Authentication failed. Please check your credentials.'
        setError(msg)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const fillCredentials = (demoEmail: string, demoPass: string = 'Password@123') => {
    setEmail(demoEmail)
    setPassword(demoPass)
    setError(null)
  }

  const handleDemo = async (demoRole: 'attendee' | 'organizer' | 'admin') => {
    setError(null)
    setIsSubmitting(true)
    try {
      await loginAsDemo(demoRole)
    } catch (err: any) {
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError('Cannot connect to Venuvia backend at http://localhost:5001. Please ensure the API server is running.')
      } else {
        setError(err.response?.data?.error?.message || err.message || 'Demo login failed')
      }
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

          {/* Instant 1-Click Login Bar for Fast Evaluation */}
          {authModalMode === 'login' && (
            <div className="mb-5 p-3 rounded-xl bg-surface-50 border border-surface-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-ink-600 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                  Instant Sign-In (1 Click)
                </span>
                <span className="text-[10px] text-ink-400 font-mono">No typing required</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleDemo('attendee')}
                  className="py-2 px-3 rounded-lg bg-white border border-surface-200 hover:border-brand-500 hover:text-brand-600 shadow-xs text-xs font-semibold text-ink-800 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <User className="w-3.5 h-3.5 text-brand-500" />
                  <span>Sign In as Attendee</span>
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleDemo('admin')}
                  className="py-2 px-3 rounded-lg bg-white border border-surface-200 hover:border-indigo-500 hover:text-indigo-600 shadow-xs text-xs font-semibold text-ink-800 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Sign In as Admin</span>
                </button>
              </div>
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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-ink-700">Email address</label>
                {authModalMode === 'login' && (
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-600">
                    <span className="text-ink-400">Prefill:</span>
                    <button
                      type="button"
                      onClick={() => fillCredentials('attendee@venuvia.in', 'Password@123')}
                      className="hover:underline font-medium"
                    >
                      Attendee
                    </button>
                    <span className="text-surface-300">|</span>
                    <button
                      type="button"
                      onClick={() => fillCredentials('admin@venuvia.in', 'Password@123')}
                      className="hover:underline font-medium"
                    >
                      Admin
                    </button>
                  </div>
                )}
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-ink-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder={authModalMode === 'login' ? 'attendee@venuvia.in or admin@venuvia.in' : 'name@example.com'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-ink-700">Password</label>
                {authModalMode === 'login' && (
                  <span className="text-[10px] text-ink-500 font-mono">Demo: Password@123</span>
                )}
              </div>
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
                  <span>{authModalMode === 'login' ? 'Sign in to Venuvia' : 'Create Venuvia account'}</span>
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
