import React, { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../lib/api'
import { UserRole } from '@venuvia/shared'

export interface AuthContextType {
  user: any | null
  token: string | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  loginWithGoogle: (data: { email: string; name: string; avatarUrl?: string; credential?: string }) => Promise<void>
  register: (data: any) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
  isAuthModalOpen: boolean
  openAuthModal: (mode?: 'login' | 'register') => void
  closeAuthModal: () => void
  authModalMode: 'login' | 'register'
  setAuthModalMode: (mode: 'login' | 'register') => void
  loginAsDemo: (role: 'attendee' | 'organizer' | 'admin') => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null)
  const [token, setToken] = useState<string | null>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage ? window.localStorage.getItem('venuvia_token') : null
    } catch {
      return null
    }
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login')

  const fetchCurrentUser = async () => {
    try {
      if (!token) {
        setUser(null)
        setIsLoading(false)
        return
      }
      const userData = await authApi.getMe()
      setUser(userData)
    } catch {
      // Invalid/expired token
      localStorage.removeItem('venuvia_token')
      setToken(null)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [token])

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password })
    if (res.data.token) {
      localStorage.setItem('venuvia_token', res.data.token)
      setToken(res.data.token)
      setUser(res.data.user)
      setIsAuthModalOpen(false)
    }
  }

  const loginWithGoogle = async (data: { email: string; name: string; avatarUrl?: string; credential?: string }) => {
    const res = await authApi.loginWithGoogle(data)
    if (res.data?.token) {
      localStorage.setItem('venuvia_token', res.data.token)
      setToken(res.data.token)
      setUser(res.data.user)
      setIsAuthModalOpen(false)
    }
  }

  const register = async (data: any) => {
    const res = await authApi.register(data)
    if (res.data.token) {
      localStorage.setItem('venuvia_token', res.data.token)
      setToken(res.data.token)
      setUser(res.data.user)
      setIsAuthModalOpen(false)
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch {}
    localStorage.removeItem('venuvia_token')
    setToken(null)
    setUser(null)
  }

  const openAuthModal = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode)
    setIsAuthModalOpen(true)
  }

  const closeAuthModal = () => {
    setIsAuthModalOpen(false)
  }

  // Quick Demo Logins for instant evaluation
  const loginAsDemo = async (role: 'attendee' | 'organizer' | 'admin') => {
    if (role === 'admin') {
      await login('admin@venuvia.in', 'Password@123')
    } else if (role === 'organizer') {
      await login('karan@sunburn.in', 'Password@123')
    } else {
      await login('attendee@venuvia.in', 'Password@123')
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        loginWithGoogle,
        register,
        logout,
        refreshUser: fetchCurrentUser,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        authModalMode,
        setAuthModalMode,
        loginAsDemo
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
