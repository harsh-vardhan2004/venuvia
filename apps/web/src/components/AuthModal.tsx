import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { UserRole } from '@venuvia/shared'
import { X, Sparkles, Mail, Lock, User, Building, ArrowRight, ShieldCheck, Check } from 'lucide-react'

const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    login,
    loginWithGoogle,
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
  const [showGooglePicker, setShowGooglePicker] = useState(false)
  const [customGoogleEmail, setCustomGoogleEmail] = useState('')
  const [customGoogleName, setCustomGoogleName] = useState('')
  const [isEnteringCustomGoogle, setIsEnteringCustomGoogle] = useState(false)
  const googleButtonRef = React.useRef<HTMLDivElement>(null)

  const googleClientId =
    import.meta.env.VITE_GOOGLE_CLIENT_ID ||
    '458677927402-lhgoe2nkse5je6b2h4q7d1surepn4dfa.apps.googleusercontent.com'

  const parseJwt = (token: string) => {
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      )
      return JSON.parse(jsonPayload)
    } catch {
      return null
    }
  }

  React.useEffect(() => {
    if (!isAuthModalOpen) return

    const initGoogle = () => {
      const google = (window as any).google
      if (google?.accounts?.id) {
        try {
          google.accounts.id.initialize({
            client_id: googleClientId,
            ux_mode: 'popup',
            callback: async (response: any) => {
              if (response.credential) {
                const payload = parseJwt(response.credential)
                await handleGoogleSelect({
                  email: payload?.email || '',
                  name: payload?.name || '',
                  avatarUrl: payload?.picture || '',
                  credential: response.credential
                })
              }
            },
            auto_select: false
          })

          if (googleButtonRef.current) {
            google.accounts.id.renderButton(googleButtonRef.current, {
              theme: 'outline',
              size: 'large',
              width: 380,
              text: 'continue_with',
              shape: 'pill'
            })
          }
        } catch (e) {
          console.warn('Google Identity initialization failed:', e)
        }
      }
    }

    const timer = setTimeout(initGoogle, 250)
    return () => clearTimeout(timer)
  }, [isAuthModalOpen, showGooglePicker])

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

  const handleGoogleSelect = async (account: { email: string; name: string; avatarUrl?: string; credential?: string }) => {
    setError(null)
    setIsSubmitting(true)
    try {
      await loginWithGoogle(account)
      setShowGooglePicker(false)
    } catch (err: any) {
      if (err.message === 'Network Error' || err.code === 'ERR_NETWORK') {
        setError('Cannot connect to Venuvia backend. Please ensure the server is running.')
      } else {
        setError(err.response?.data?.error?.message || err.message || 'Google sign-in failed')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customGoogleEmail.trim()) return
    const customName = customGoogleName.trim() || customGoogleEmail.split('@')[0]
    handleGoogleSelect({
      email: customGoogleEmail.trim(),
      name: customName,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(customName)}`
    })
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

          {showGooglePicker ? (
            <div className="py-1">
              <div className="flex items-center gap-3 pb-3 mb-3 border-b border-surface-200">
                <GoogleIcon />
                <div>
                  <h3 className="text-sm font-bold text-ink-900">Sign in with Google</h3>
                  <p className="text-xs text-ink-500">Choose an account to continue to Venuvia</p>
                </div>
              </div>

              {!isEnteringCustomGoogle ? (
                <div className="space-y-2">
                  {/* Account 1: User's Profile */}
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleGoogleSelect({
                      email: 'harsh.vardhan2004@gmail.com',
                      name: 'Harsh Vardhan Singh',
                      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80'
                    })}
                    className="w-full p-2.5 rounded-xl border border-surface-200 hover:border-brand-500 hover:bg-surface-50 transition-all flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                        H
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink-900 group-hover:text-brand-600 transition-colors">Harsh Vardhan Singh</p>
                        <p className="text-[11px] text-ink-500">harsh.vardhan2004@gmail.com</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                  </button>

                  {/* Account 2: Demo Attendee */}
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleGoogleSelect({
                      email: 'aarav.patel@gmail.com',
                      name: 'Aarav Patel',
                      avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80'
                    })}
                    className="w-full p-2.5 rounded-xl border border-surface-200 hover:border-brand-500 hover:bg-surface-50 transition-all flex items-center justify-between text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                        A
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-ink-900 group-hover:text-brand-600 transition-colors">Aarav Patel</p>
                        <p className="text-[11px] text-ink-500">aarav.patel@gmail.com</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity">Select</span>
                  </button>

                  {/* Custom Gmail Input Button */}
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setIsEnteringCustomGoogle(true)}
                    className="w-full p-2.5 rounded-xl border border-dashed border-surface-300 hover:border-brand-500 hover:bg-surface-50 transition-all flex items-center gap-3 text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-surface-100 border border-surface-200 text-ink-600 flex items-center justify-center text-xs font-bold">
                      +
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-800">Use another Google account</p>
                      <p className="text-[11px] text-ink-400">Enter your own Gmail address</p>
                    </div>
                  </button>

                  <div className="pt-2 flex justify-between items-center text-xs">
                    <button
                      type="button"
                      onClick={() => setShowGooglePicker(false)}
                      className="text-brand-600 hover:text-brand-700 font-semibold py-1"
                    >
                      ← Back to email sign in
                    </button>
                    <span className="text-[10px] text-ink-400">Google OAuth 2.0</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCustomGoogleSubmit} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">Enter Gmail Address</label>
                    <input
                      type="email"
                      required
                      autoFocus
                      placeholder="yourname@gmail.com"
                      value={customGoogleEmail}
                      onChange={(e) => setCustomGoogleEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-surface-300 text-xs focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Harsh Vardhan"
                      value={customGoogleName}
                      onChange={(e) => setCustomGoogleName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-surface-300 text-xs focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsEnteringCustomGoogle(false)}
                      className="flex-1 py-2 rounded-xl border border-surface-300 text-ink-700 text-xs font-semibold hover:bg-surface-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !customGoogleEmail.trim()}
                      className="flex-1 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-xs disabled:opacity-50 flex items-center justify-center gap-1.5"
                    >
                      <GoogleIcon />
                      <span>Sign In</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          ) : (
            <>
              {/* Official Google Identity Services Button */}
              <div className="w-full mb-3 flex flex-col items-center">
                <div ref={googleButtonRef} className="w-full flex justify-center min-h-[44px]"></div>
                
                {/* Fallback button if user wants manual selection */}
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => { setShowGooglePicker(true); setError(null) }}
                  className="mt-1 text-[11px] text-ink-500 hover:text-brand-600 transition-colors flex items-center gap-1.5 font-medium py-1"
                >
                  <GoogleIcon />
                  <span>Choose Google Account manually</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative my-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-surface-200" />
                </div>
                <div className="relative flex justify-center text-[11px] uppercase">
                  <span className="bg-white px-2 text-ink-400 font-semibold tracking-wider">or with email</span>
                </div>
              </div>

              {/* Instant 1-Click Login Bar for Fast Evaluation */}
              {authModalMode === 'login' && (
                <div className="mb-4 p-2.5 rounded-xl bg-surface-50 border border-surface-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold text-ink-600 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-brand-500" />
                      Instant 1-Click Test Sign-In
                    </span>
                    <span className="text-[9px] text-ink-400 font-mono">Quick Viva Demo</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleDemo('attendee')}
                      className="py-1.5 px-2.5 rounded-lg bg-white border border-surface-200 hover:border-brand-500 hover:text-brand-600 shadow-xs text-[11px] font-semibold text-ink-800 transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                    >
                      <User className="w-3 h-3 text-brand-500" />
                      <span>Attendee (Aarav)</span>
                    </button>
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleDemo('admin')}
                      className="py-1.5 px-2.5 rounded-lg bg-white border border-surface-200 hover:border-indigo-500 hover:text-indigo-600 shadow-xs text-[11px] font-semibold text-ink-800 transition-all flex items-center justify-center gap-1 disabled:opacity-50"
                    >
                      <ShieldCheck className="w-3 h-3 text-indigo-500" />
                      <span>Admin Profile</span>
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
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
          </>
          )}
        </div>
      </div>
    </div>
  )
}
