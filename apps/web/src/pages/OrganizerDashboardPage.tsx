import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { organizerApi, eventsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import type { OrganizerStats } from '@venuvia/shared'
import {
  TrendingUp,
  Ticket,
  Calendar,
  Users,
  PlusCircle,
  QrCode,
  Tag,
  ArrowRight,
  Eye,
  FileSpreadsheet,
  CheckCircle2,
  Clock
} from 'lucide-react'

export const OrganizerDashboardPage: React.FC = () => {
  const { user, openAuthModal } = useAuth()
  const navigate = useNavigate()

  const [stats, setStats] = useState<OrganizerStats | null>(null)
  const [events, setEvents] = useState<any[]>([])
  const [promos, setPromos] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'events' | 'promos'>('overview')

  // New Promo Code state
  const [newPromoCode, setNewPromoCode] = useState('')
  const [newPromoDiscount, setNewPromoDiscount] = useState('20')
  const [newPromoType, setNewPromoType] = useState('PERCENTAGE')
  const [promoMessage, setPromoMessage] = useState<string | null>(null)

  const loadOrganizerData = async () => {
    setIsLoading(true)
    try {
      const [sData, eData, pData] = await Promise.all([
        organizerApi.getStats().catch(() => null),
        organizerApi.getEvents().catch(() => []),
        organizerApi.getPromos().catch(() => [])
      ])
      setStats(sData)
      setEvents(eData)
      setPromos(pData)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      loadOrganizerData()
    }
  }, [user])

  const handleTogglePublish = async (eventId: string, currentStatus: string) => {
    try {
      if (currentStatus === 'PUBLISHED') {
        await eventsApi.unpublish(eventId)
      } else {
        await eventsApi.publish(eventId)
      }
      loadOrganizerData()
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Action failed')
    }
  }

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPromoCode.trim()) return

    try {
      await organizerApi.createPromo({
        code: newPromoCode.trim().toUpperCase(),
        discountType: newPromoType,
        discountValue: parseFloat(newPromoDiscount),
        maxUses: 100
      })
      setPromoMessage(`Promo code "${newPromoCode.toUpperCase()}" created successfully!`)
      setNewPromoCode('')
      loadOrganizerData()
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to create promo code')
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
        <Navbar />
        <AuthModal />
        <div className="flex-1 max-w-md mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold text-ink-900 brand-font">Organizer Portal</h2>
          <p className="text-sm text-ink-600 mt-2">Sign in as an organizer to view your real-time stats and events.</p>
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="mt-6 px-6 py-3 rounded-xl bg-brand-500 text-white font-semibold text-sm shadow-sm"
          >
            Sign in as Organizer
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
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-600">
                ORGANIZER CONTROL CENTER
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-0.5">
              Event Management & Sales
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/organizer/check-in"
              className="px-4 py-2.5 rounded-xl border border-surface-300 hover:border-brand-500 bg-white text-ink-800 text-xs font-semibold shadow-sm transition-colors flex items-center gap-2"
            >
              <QrCode className="w-4 h-4 text-brand-500" />
              <span>Launch Check-in Desk</span>
            </Link>

            <Link
              to="/organizer/events/new"
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create New Event</span>
            </Link>
          </div>
        </div>

        {/* Real KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Gross Sales</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                ₹{stats?.totalRevenue.toLocaleString('en-IN') || 0}
              </h3>
              <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Verified orders</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-500 flex items-center justify-center">
              <span className="font-bold text-lg font-mono">₹</span>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Tickets Issued</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                {stats?.totalTicketsSold || 0}
              </h3>
              <p className="text-[11px] text-ink-500 mt-1">Total attendee passes</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Ticket className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Active Events</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                {stats?.activeEventsCount || 0}
              </h3>
              <p className="text-[11px] text-ink-500 mt-1">Published in discovery</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-surface-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Check-in Rate</p>
              <h3 className="text-2xl font-bold text-ink-900 font-mono mt-1">
                {stats?.checkInRate || 0}%
              </h3>
              <p className="text-[11px] text-ink-500 mt-1">Scanned at venue gates</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-surface-200 mb-6 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'overview'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            Overview & Sales Trends
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('events')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'events'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            My Events ({events.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('promos')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'promos'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            Discount Codes ({promos.length})
          </button>
        </div>

        {/* Tab: Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sales Trends Chart Representation */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-surface-200 shadow-sm">
              <h3 className="text-base font-bold text-ink-900 brand-font mb-4">
                Revenue Over Past 14 Days
              </h3>

              {stats?.salesTimeline && stats.salesTimeline.length > 0 ? (
                <div className="h-60 flex items-end gap-2 pt-6 pb-2 border-b border-surface-200">
                  {stats.salesTimeline.map((item) => {
                    const maxRev = Math.max(...stats.salesTimeline.map((s) => s.revenue), 1000)
                    const heightPercent = Math.max(10, (item.revenue / maxRev) * 100)

                    return (
                      <div key={item.date} className="flex-1 flex flex-col items-center gap-1 group">
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className="w-full rounded-t-lg bg-brand-400 group-hover:bg-brand-500 transition-all relative"
                        >
                          <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-ink-900 text-white text-[9px] font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            ₹{item.revenue} ({item.tickets} tix)
                          </div>
                        </div>
                        <span className="text-[9px] text-ink-400 font-mono rotate-45 origin-left">
                          {item.date.slice(5)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-xs text-ink-500 py-12 text-center">No sales recorded yet.</p>
              )}
            </div>

            {/* Recent Orders */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-surface-200 shadow-sm">
              <h3 className="text-base font-bold text-ink-900 brand-font mb-4">
                Recent Attendee Orders
              </h3>
              <div className="space-y-3">
                {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                  stats.recentOrders.slice(0, 5).map((order) => (
                    <div
                      key={order.id}
                      className="p-3 rounded-xl bg-surface-50 border border-surface-100 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold text-ink-900">{order.customerName}</p>
                        <p className="text-[11px] text-ink-500 mt-0.5">{order.eventTitle}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold font-mono text-ink-900">
                          {order.amount === 0 ? 'Free' : `₹${order.amount}`}
                        </p>
                        <span className="text-[10px] text-emerald-600 font-bold uppercase">
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-ink-500 py-8 text-center">No recent orders.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Events */}
        {activeTab === 'events' && (
          <div className="bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-50 border-b border-surface-200 text-ink-500 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-6">Event</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">City</th>
                    <th className="py-3 px-4">Tickets Sold</th>
                    <th className="py-3 px-4">Revenue</th>
                    <th className="py-3 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {events.map((e) => (
                    <tr key={e.id} className="hover:bg-surface-50/50">
                      <td className="py-4 px-6 flex items-center gap-3">
                        <img
                          src={e.coverImage}
                          alt={e.title}
                          className="w-12 h-12 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <Link
                            to={`/events/${e.slug || e.id}`}
                            className="font-bold text-ink-900 hover:text-brand-600"
                          >
                            {e.title}
                          </Link>
                          <p className="text-[11px] text-ink-400 mt-0.5">
                            {new Date(e.startAt).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            e.status === 'PUBLISHED'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {e.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-medium text-ink-700">{e.city}</td>
                      <td className="py-4 px-4 font-mono font-semibold">
                        {e.totalSold} / {e.totalCapacity}
                      </td>
                      <td className="py-4 px-4 font-mono font-bold text-ink-900">
                        ₹{e.revenue.toLocaleString('en-IN')}
                      </td>
                      <td className="py-4 px-6 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(e.id, e.status)}
                          className="px-3 py-1 rounded-lg border border-surface-300 text-ink-700 hover:bg-surface-100 font-semibold"
                        >
                          {e.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                        </button>
                        <Link
                          to={`/events/${e.slug || e.id}`}
                          className="px-3 py-1 rounded-lg bg-surface-100 text-ink-800 hover:bg-surface-200 font-semibold"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Promos */}
        {activeTab === 'promos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-surface-200 shadow-sm">
              <h3 className="text-base font-bold text-ink-900 brand-font mb-4">
                Create Promotional Code
              </h3>
              {promoMessage && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  {promoMessage}
                </div>
              )}
              <form onSubmit={handleCreatePromo} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-ink-700 mb-1">Code Name (e.g. VIP50)</label>
                  <input
                    type="text"
                    required
                    value={newPromoCode}
                    onChange={(e) => setNewPromoCode(e.target.value)}
                    placeholder="SUMMERFEST"
                    className="w-full uppercase font-mono px-3 py-2 rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-ink-700 mb-1">Discount Type</label>
                    <select
                      value={newPromoType}
                      onChange={(e) => setNewPromoType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                    >
                      <option value="PERCENTAGE">Percentage (%)</option>
                      <option value="FIXED_AMOUNT">Flat Amount (₹)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-ink-700 mb-1">Value</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={newPromoDiscount}
                      onChange={(e) => setNewPromoDiscount(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-surface-300 focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-xs shadow-sm transition-all"
                >
                  Create Code
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-surface-200 shadow-sm">
              <h3 className="text-base font-bold text-ink-900 brand-font mb-4">
                Active Promotional Codes
              </h3>
              <div className="space-y-3">
                {promos.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-xl border border-surface-200 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-brand-600 text-sm">{p.code}</span>
                      <p className="text-ink-500 text-[11px] mt-0.5">
                        {p.discountValue}
                        {p.discountType === 'PERCENTAGE' ? '%' : '₹'} off • Used {p.usedCount} times
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
export default OrganizerDashboardPage
