import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { adminApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import {
  Shield,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Lock,
  Unlock,
  Sparkles,
  FileText,
  Bot
} from 'lucide-react'
import { AiDiscoveryPanel } from '../components/admin/AiDiscoveryPanel'

export const AdminDashboardPage: React.FC = () => {
  const { user, openAuthModal } = useAuth()

  const [stats, setStats] = useState<any>(null)
  const [users, setUsers] = useState<any[]>([])
  const [auditLogs, setAuditLogs] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'discovery' | 'users' | 'logs'>('discovery')
  const [userSearch, setUserSearch] = useState('')

  const loadAdminData = async () => {
    setIsLoading(true)
    try {
      const [sData, uData, lData] = await Promise.all([
        adminApi.getStats().catch(() => null),
        adminApi.listUsers({ q: userSearch || undefined }).catch(() => ({ items: [] })),
        adminApi.getAuditLogs().catch(() => [])
      ])
      setStats(sData)
      setUsers(uData.items || [])
      setAuditLogs(lData || [])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user && user.role === 'ADMIN') {
      loadAdminData()
    }
  }, [user, userSearch])

  const handleToggleSuspension = async (userId: string) => {
    try {
      await adminApi.toggleSuspension(userId)
      loadAdminData()
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Suspension toggle failed')
    }
  }

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
        <Navbar />
        <AuthModal />
        <div className="flex-1 max-w-md mx-auto px-4 py-24 text-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-ink-900 brand-font">Administrator Access Only</h2>
          <p className="text-sm text-ink-600 mt-2">
            You must be logged in as an administrator to view platform analytics and moderate users.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="mt-6 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold text-sm shadow-sm"
          >
            Sign in as Admin
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-600">
                PLATFORM SUPERVISION
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-0.5">
              Administrator Console
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            Root Admin Verified
          </span>
        </div>

        {/* Global Platform KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Gross Merchandise Value</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                ₹{stats?.totalGrossVolume ? stats.totalGrossVolume.toLocaleString('en-IN') : 0}
              </h3>
              <p className="text-[11px] text-ink-500 mt-0.5">Total tickets value sold</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg font-mono">
              ₹
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Platform Take (5%)</p>
              <h3 className="text-2xl font-bold text-brand-600 font-mono mt-1">
                ₹{stats?.platformRevenue ? stats.platformRevenue.toLocaleString('en-IN') : 0}
              </h3>
              <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Estimated revenue</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Registered Accounts</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                {stats?.totalUsers || 0}
              </h3>
              <p className="text-[11px] text-ink-500 mt-0.5">{stats?.totalOrganizers || 0} Organizers</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Published Events</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                {stats?.totalEvents || 0}
              </h3>
              <p className="text-[11px] text-ink-500 mt-0.5">Live in India marketplace</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-surface-200 mb-6 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('discovery')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'discovery'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <Bot className="w-4 h-4 text-brand-500" />
            <span>AI Event Discovery</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'users'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            User Account Management ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'logs'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            Audit Logs & Security Trail ({auditLogs.length})
          </button>
        </div>

        {/* Tab: AI Event Discovery */}
        {activeTab === 'discovery' && (
          <AiDiscoveryPanel />
        )}

        {/* Tab: Users */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-surface-200 flex items-center justify-between">
              <h3 className="font-bold text-base text-ink-900 brand-font">User Accounts</h3>
              <input
                type="search"
                placeholder="Search by name or email..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="px-3 py-1.5 text-xs rounded-xl border border-surface-300 focus:outline-none focus:border-indigo-500 w-64"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-50 border-b border-surface-200 text-ink-500 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-6">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Orders</th>
                    <th className="py-3 px-4">Created Date</th>
                    <th className="py-3 px-6 text-right">Moderation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-surface-50/50">
                      <td className="py-3.5 px-6">
                        <p className="font-bold text-ink-900">{u.name}</p>
                        <p className="text-[11px] text-ink-500">{u.email}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.role === 'ADMIN'
                              ? 'bg-purple-50 text-purple-700'
                              : u.role === 'ORGANIZER'
                              ? 'bg-brand-50 text-brand-700'
                              : 'bg-surface-100 text-ink-700'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.isSuspended ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {u.isSuspended ? 'Suspended' : 'Active'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold">{u.ordersCount}</td>
                      <td className="py-3.5 px-4 text-ink-500">
                        {new Date(u.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {u.role !== 'ADMIN' && (
                          <button
                            type="button"
                            onClick={() => handleToggleSuspension(u.id)}
                            className={`px-3 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              u.isSuspended
                                ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-50'
                                : 'border-red-300 text-red-700 hover:bg-red-50'
                            }`}
                          >
                            {u.isSuspended ? 'Restore' : 'Suspend'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Audit Logs */}
        {activeTab === 'logs' && (
          <div className="bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-surface-50 border-b border-surface-200 text-ink-500 font-bold uppercase tracking-wider font-sans">
                  <tr>
                    <th className="py-3 px-6">Timestamp</th>
                    <th className="py-3 px-4">Action</th>
                    <th className="py-3 px-4">Resource</th>
                    <th className="py-3 px-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-surface-50/50">
                      <td className="py-3 px-6 text-ink-500 text-[11px]">
                        {new Date(log.createdAt).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3 px-4 font-bold text-ink-900">{log.action}</td>
                      <td className="py-3 px-4 text-indigo-600 font-semibold">{log.resource}</td>
                      <td className="py-3 px-4 text-ink-600 text-[11px] font-sans">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
export default AdminDashboardPage
