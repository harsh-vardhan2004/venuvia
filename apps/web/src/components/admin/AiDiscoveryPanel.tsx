import React, { useState, useEffect } from 'react'
import {
  Sparkles,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  Edit3,
  Eye,
  Bot,
  Filter,
  Layers,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  ShieldCheck,
  Check,
  X
} from 'lucide-react'
import { aiDiscoveryApi } from '../../lib/api'
import {
  DiscoveredEventItem,
  DiscoveryJobStatus,
  DiscoverySourceInfo,
  INDIAN_CITIES,
  EVENT_CATEGORIES
} from '@venuvia/shared'

export const AiDiscoveryPanel: React.FC = () => {
  const [jobStatus, setJobStatus] = useState<DiscoveryJobStatus | null>(null)
  const [sources, setSources] = useState<DiscoverySourceInfo[]>([])
  const [events, setEvents] = useState<DiscoveredEventItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isStarting, setIsStarting] = useState(false)

  // Filters
  const [selectedCity, setSelectedCity] = useState('All cities')
  const [selectedSource, setSelectedSource] = useState('all')
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'DUPLICATE' | 'REJECTED'>('PENDING')
  const [searchQuery, setSearchQuery] = useState('')
  const [forceRuleBased, setForceRuleBased] = useState(false)

  // Modals
  const [inspectEvent, setInspectEvent] = useState<DiscoveredEventItem | null>(null)
  const [editEvent, setEditEvent] = useState<DiscoveredEventItem | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null)

  // Edit form state
  const [editForm, setEditForm] = useState({
    title: '',
    category: '',
    city: '',
    venueName: '',
    venueAddress: '',
    price: 0,
    coverImage: '',
    description: '',
    summary: '',
    reviewNotes: ''
  })

  // Load status and sources on mount
  const refreshData = async () => {
    setIsLoading(true)
    try {
      const [statusData, sourcesData, eventsData] = await Promise.all([
        aiDiscoveryApi.getStatus().catch(() => null),
        aiDiscoveryApi.getSources().catch(() => []),
        aiDiscoveryApi.listEvents({
          status: statusFilter === 'ALL' ? undefined : statusFilter,
          city: selectedCity === 'All cities' ? undefined : selectedCity,
          q: searchQuery || undefined
        }).catch(() => ({ items: [] }))
      ])

      if (statusData) setJobStatus(statusData)
      setSources(sourcesData || [])
      setEvents(eventsData.items || [])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    refreshData()
  }, [statusFilter, selectedCity, searchQuery])

  // Poll status while job is RUNNING
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (jobStatus?.status === 'RUNNING') {
      interval = setInterval(async () => {
        const s = await aiDiscoveryApi.getStatus().catch(() => null)
        if (s) {
          setJobStatus(s)
          if (s.status !== 'RUNNING') {
            refreshData()
          }
        }
      }, 2500)
    }
    return () => clearInterval(interval)
  }, [jobStatus?.status])

  // Trigger discovery
  const handleStartDiscovery = async () => {
    setIsStarting(true)
    setActionSuccessMsg(null)
    try {
      const res = await aiDiscoveryApi.start({
        city: selectedCity,
        sourceId: selectedSource,
        limit: 15,
        forceRuleBased
      })
      if (res.success) {
        setActionSuccessMsg(res.message)
        const s = await aiDiscoveryApi.getStatus().catch(() => null)
        if (s) setJobStatus(s)
      } else {
        alert(res.message)
      }
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to start discovery')
    } finally {
      setIsStarting(false)
    }
  }

  // Approve event
  const handleApprove = async (id: string) => {
    try {
      await aiDiscoveryApi.approveEvent(id)
      setActionSuccessMsg('Event approved and successfully published to Venuvia marketplace!')
      refreshData()
      if (inspectEvent?.id === id) setInspectEvent(null)
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Approval failed')
    }
  }

  // Reject event
  const handleReject = async (id: string) => {
    const reason = prompt('Optional rejection note:', 'Information quality or duplicate')
    try {
      await aiDiscoveryApi.rejectEvent(id, reason || undefined)
      setActionSuccessMsg('Event rejected.')
      refreshData()
      if (inspectEvent?.id === id) setInspectEvent(null)
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Rejection failed')
    }
  }

  // Open Edit Modal
  const openEditModal = (item: DiscoveredEventItem) => {
    setEditEvent(item)
    setEditForm({
      title: item.title,
      category: item.category,
      city: item.city,
      venueName: item.venueName || '',
      venueAddress: item.venueAddress || '',
      price: item.price || 0,
      coverImage: item.coverImage || '',
      description: item.description,
      summary: item.summary || '',
      reviewNotes: item.reviewNotes || ''
    })
  }

  // Save Edit
  const handleSaveEdit = async () => {
    if (!editEvent) return
    setIsSaving(true)
    try {
      await aiDiscoveryApi.updateEvent(editEvent.id, {
        title: editForm.title,
        category: editForm.category,
        city: editForm.city,
        venueName: editForm.venueName,
        venueAddress: editForm.venueAddress,
        price: Number(editForm.price),
        coverImage: editForm.coverImage,
        description: editForm.description,
        summary: editForm.summary,
        reviewNotes: editForm.reviewNotes
      })
      setActionSuccessMsg('Discovered event updated.')
      setEditEvent(null)
      refreshData()
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Update failed')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Banner Alert */}
      {actionSuccessMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI Status Row */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-surface-200 shadow-sm">
          <p className="text-[11px] font-bold text-ink-400 uppercase tracking-wider">Total Discovered</p>
          <h4 className="text-2xl font-extrabold text-ink-900 font-mono mt-1">
            {jobStatus?.eventsFound || 0}
          </h4>
          <p className="text-[11px] text-ink-500 mt-0.5">Public Indian listings</p>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 shadow-sm">
          <p className="text-[11px] font-bold text-amber-700 uppercase tracking-wider">Pending Review</p>
          <h4 className="text-2xl font-extrabold text-amber-800 font-mono mt-1">
            {jobStatus?.pendingApprovalCount || 0}
          </h4>
          <p className="text-[11px] text-amber-700 mt-0.5 font-medium">Awaiting approval</p>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 shadow-sm">
          <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Processed & Ready</p>
          <h4 className="text-2xl font-extrabold text-emerald-800 font-mono mt-1">
            {jobStatus?.eventsProcessed || 0}
          </h4>
          <p className="text-[11px] text-emerald-700 mt-0.5 font-medium">Extracted & formatted</p>
        </div>

        <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 shadow-sm">
          <p className="text-[11px] font-bold text-rose-700 uppercase tracking-wider">Duplicates Flagged</p>
          <h4 className="text-2xl font-extrabold text-rose-800 font-mono mt-1">
            {jobStatus?.duplicatesFound || 0}
          </h4>
          <p className="text-[11px] text-rose-700 mt-0.5 font-medium">Prevented collisions</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-100 border border-surface-200 shadow-sm col-span-2 sm:col-span-1">
          <p className="text-[11px] font-bold text-ink-400 uppercase tracking-wider">Failed Records</p>
          <h4 className="text-2xl font-extrabold text-ink-900 font-mono mt-1">
            {jobStatus?.failedRecords || 0}
          </h4>
          <p className="text-[11px] text-ink-500 mt-0.5">Malformed sources</p>
        </div>
      </div>

      {/* Discovery Launch Control Bar */}
      <div className="p-6 rounded-3xl bg-white border border-surface-200 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200/60 text-indigo-700 text-[11px] font-bold uppercase tracking-wider mb-2">
              <Bot className="w-3.5 h-3.5" />
              <span>AI Extraction Engine</span>
            </div>
            <h3 className="text-lg font-bold text-ink-900 brand-font">
              Autonomous Indian Event Discovery
            </h3>
            <p className="text-xs text-ink-600 mt-0.5">
              Collect, normalize, and extract public events from permitted cultural forums across Indian metropolitan centers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={refreshData}
              disabled={isLoading}
              className="p-3 rounded-xl border border-surface-200 hover:bg-surface-50 text-ink-600 transition-colors"
              title="Refresh status & records"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleStartDiscovery}
              disabled={isStarting || jobStatus?.status === 'RUNNING'}
              className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Sparkles className={`w-4 h-4 ${jobStatus?.status === 'RUNNING' ? 'animate-spin' : ''}`} />
              <span>
                {jobStatus?.status === 'RUNNING' ? 'Discovering Events...' : 'Start AI Discovery'}
              </span>
            </button>
          </div>
        </div>

        {/* Live Job Status Ticker */}
        {jobStatus?.status === 'RUNNING' && (
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200 flex items-center gap-3 text-xs font-semibold text-indigo-900 animate-pulse">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-ping" />
            <span className="flex-1">
              Active Job Status: {jobStatus.currentStep || 'Processing raw events...'}
            </span>
            <span className="font-mono text-indigo-700 font-bold">
              {jobStatus.eventsProcessed} / {jobStatus.eventsFound} processed
            </span>
          </div>
        )}

        {/* Source & City Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-surface-100">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-ink-400 mb-1.5">
              Target City
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-surface-200 bg-surface-50/50 text-xs font-semibold text-ink-800 focus:outline-none focus:border-brand-500"
            >
              {INDIAN_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-ink-400 mb-1.5">
              Permitted Source
            </label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-surface-200 bg-surface-50/50 text-xs font-semibold text-ink-800 focus:outline-none focus:border-brand-500"
            >
              <option value="all">All Permitted Sources ({sources.length})</option>
              {sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.supportedCities.join(', ')})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <label className="flex items-center gap-2 p-2.5 rounded-xl border border-surface-200 bg-surface-50/50 cursor-pointer select-none text-xs font-semibold text-ink-700">
              <input
                type="checkbox"
                checked={forceRuleBased}
                onChange={(e) => setForceRuleBased(e.target.checked)}
                className="rounded text-brand-500 focus:ring-brand-400"
              />
              <span>Force Rule-Based Extraction</span>
            </label>
          </div>
        </div>
      </div>

      {/* Review Section */}
      <div className="bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
        {/* Filter Navigation Tabs */}
        <div className="p-5 border-b border-surface-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['PENDING', 'ALL', 'APPROVED', 'DUPLICATE', 'REJECTED'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  statusFilter === tab
                    ? 'bg-ink-900 text-white shadow-sm'
                    : 'bg-surface-100 text-ink-600 hover:bg-surface-200'
                }`}
              >
                {tab === 'PENDING' && 'Pending Review'}
                {tab === 'ALL' && 'All Discovered'}
                {tab === 'APPROVED' && 'Approved (Live)'}
                {tab === 'DUPLICATE' && 'Duplicates'}
                {tab === 'REJECTED' && 'Rejected'}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Filter by title or venue..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl border border-surface-200 bg-surface-50 text-xs text-ink-900 focus:outline-none focus:border-brand-500 w-full sm:w-64"
            />
          </div>
        </div>

        {/* Empty State */}
        {events.length === 0 && !isLoading && (
          <div className="p-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-surface-100 text-ink-400 flex items-center justify-center mx-auto mb-3">
              <Layers className="w-7 h-7" />
            </div>
            <h4 className="text-base font-bold text-ink-900 brand-font">No events in this category</h4>
            <p className="text-xs text-ink-500 max-w-sm mx-auto mt-1">
              Select another status filter or click "Start AI Discovery" to crawl allowed sources.
            </p>
          </div>
        )}

        {/* Event Review Cards List */}
        <div className="divide-y divide-surface-100">
          {events.map((event) => {
            const startDate = new Date(event.startAt)
            const dateStr = startDate.toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })
            const timeStr = startDate.toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit'
            })

            return (
              <div
                key={event.id}
                className="p-5 hover:bg-surface-50/60 transition-colors flex flex-col lg:flex-row gap-5 items-start justify-between"
              >
                {/* Left Thumbnail & Core Info */}
                <div className="flex gap-4 flex-1">
                  <div className="w-24 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden bg-surface-100 shrink-0 border border-surface-200">
                    <img
                      src={event.coverImage || 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80'}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      {/* Extraction Method Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          event.extractionMethod === 'AI_EXTRACTED'
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : 'bg-surface-100 text-ink-600 border border-surface-200'
                        }`}
                      >
                        <Bot className="w-3 h-3" />
                        <span>{event.extractionMethod === 'AI_EXTRACTED' ? 'AI Extracted' : 'Rule-Based Fallback'}</span>
                        {event.aiConfidence && (
                          <span className="font-mono opacity-80">
                            ({Math.round(event.aiConfidence * 100)}%)
                          </span>
                        )}
                      </span>

                      {/* Status Badge */}
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                          event.status === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : event.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : event.status === 'DUPLICATE'
                            ? 'bg-surface-100 text-ink-500 border border-surface-200 font-medium'
                            : 'bg-surface-200 text-ink-600'
                        }`}
                      >
                        {event.status}
                      </span>

                      <span className="text-[11px] font-bold text-ink-500 bg-surface-100 px-2 py-0.5 rounded-md">
                        {event.category}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-ink-900 brand-font leading-snug">
                      {event.title}
                    </h4>

                    {event.summary && (
                      <p className="text-xs text-ink-600 line-clamp-1 mt-1">
                        {event.summary}
                      </p>
                    )}

                    {/* Metadata details */}
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-2 text-xs text-ink-500">
                      <div className="flex items-center gap-1 font-medium text-ink-700">
                        <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>{event.venueName || 'Venue TBD'}, {event.city}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-ink-400 shrink-0" />
                        <span>{dateStr} • {timeStr}</span>
                      </div>
                      <div className="font-semibold text-ink-800">
                        {event.price === 0 ? (
                          <span className="text-emerald-600">Free Entry</span>
                        ) : (
                          <span>₹{event.price.toLocaleString('en-IN')}</span>
                        )}
                      </div>
                    </div>

                    {/* Source Attribution */}
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-ink-400">
                      <span>Source: <strong className="text-ink-600">{event.sourceWebsite}</strong></span>
                      <span>•</span>
                      <a
                        href={event.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 text-indigo-600 hover:text-indigo-800 font-semibold"
                      >
                        <span>View original page</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Subtle Existing Listing Note */}
                    {event.isDuplicate && (
                      <div className="mt-2 text-[11px] text-ink-400 flex items-center gap-1.5 font-normal">
                        <span className="w-1.5 h-1.5 rounded-full bg-surface-400" />
                        <span>Identified as existing listing in catalog</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 w-full lg:w-auto justify-end pt-2 lg:pt-0 border-t lg:border-t-0 border-surface-100">
                  <button
                    type="button"
                    onClick={() => setInspectEvent(event)}
                    className="p-2 rounded-xl border border-surface-200 hover:bg-surface-100 text-ink-600 text-xs font-semibold transition-colors flex items-center gap-1"
                    title="Inspect extracted details"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Inspect</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(event)}
                    className="p-2 rounded-xl border border-surface-200 hover:bg-surface-100 text-ink-600 text-xs font-semibold transition-colors flex items-center gap-1"
                    title="Edit event details"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Edit</span>
                  </button>

                  {event.status !== 'REJECTED' && (
                    <button
                      type="button"
                      onClick={() => handleReject(event.id)}
                      className="p-2 rounded-xl border border-surface-200 hover:bg-rose-50 text-rose-600 text-xs font-semibold transition-colors flex items-center gap-1"
                      title="Reject event"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Reject</span>
                    </button>
                  )}

                  {event.status !== 'APPROVED' ? (
                    <button
                      type="button"
                      onClick={() => handleApprove(event.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm hover:shadow transition-all flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve & Publish</span>
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Live on Venuvia</span>
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Inspect Modal */}
      {inspectEvent && (
        <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-surface-200 p-6 space-y-5 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-surface-100">
              <h3 className="text-lg font-bold text-ink-900 brand-font">
                Discovered Event Detail Inspector
              </h3>
              <button
                type="button"
                onClick={() => setInspectEvent(null)}
                className="p-1 rounded-lg text-ink-400 hover:text-ink-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                {inspectEvent.category} • {inspectEvent.city}
              </span>
              <h2 className="text-xl font-bold text-ink-900 brand-font mt-1">
                {inspectEvent.title}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-surface-50 border border-surface-200">
                <span className="font-bold text-ink-400 block mb-0.5">VENUE</span>
                <span className="font-semibold text-ink-800">{inspectEvent.venueName || 'N/A'}</span>
                <p className="text-[11px] text-ink-500 mt-0.5">{inspectEvent.venueAddress}</p>
              </div>

              <div className="p-3 rounded-xl bg-surface-50 border border-surface-200">
                <span className="font-bold text-ink-400 block mb-0.5">PRICE & TICKETING</span>
                <span className="font-semibold text-ink-800">
                  {inspectEvent.price === 0 ? 'Free RSVP Entry' : `₹${inspectEvent.price} INR`}
                </span>
                <p className="text-[11px] text-ink-500 mt-0.5">Host: {inspectEvent.organizerName || 'Verified'}</p>
              </div>
            </div>

            <div>
              <span className="font-bold text-xs text-ink-400 block mb-1">DESCRIPTION</span>
              <p className="text-xs text-ink-700 leading-relaxed bg-surface-50 p-4 rounded-xl border border-surface-200 whitespace-pre-wrap">
                {inspectEvent.description}
              </p>
            </div>

            <div>
              <span className="font-bold text-xs text-ink-400 block mb-1">ORIGINAL SOURCE ATTRIBUTION</span>
              <div className="p-3 rounded-xl bg-indigo-50/50 border border-indigo-100 text-xs text-indigo-900 flex items-center justify-between">
                <span>{inspectEvent.sourceWebsite}</span>
                <a
                  href={inspectEvent.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline flex items-center gap-1"
                >
                  <span>Open URL</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-surface-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setInspectEvent(null)}
                className="px-5 py-2.5 rounded-xl border border-surface-200 text-ink-700 text-xs font-semibold hover:bg-surface-50"
              >
                Close
              </button>
              {inspectEvent.status !== 'APPROVED' && (
                <button
                  type="button"
                  onClick={() => handleApprove(inspectEvent.id)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                >
                  Approve & Publish Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editEvent && (
        <div className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-surface-200 p-6 space-y-4 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-surface-100">
              <h3 className="text-lg font-bold text-ink-900 brand-font">
                Edit Discovered Event Details
              </h3>
              <button
                type="button"
                onClick={() => setEditEvent(null)}
                className="p-1 rounded-lg text-ink-400 hover:text-ink-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">Title</label>
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">Category</label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
                >
                  {EVENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">City</label>
                <select
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
                >
                  {INDIAN_CITIES.filter((c) => c !== 'All cities').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">Venue Name</label>
                <input
                  type="text"
                  value={editForm.venueName}
                  onChange={(e) => setEditForm({ ...editForm, venueName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">Ticket Price (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">Venue Address</label>
              <input
                type="text"
                value={editForm.venueAddress}
                onChange={(e) => setEditForm({ ...editForm, venueAddress: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">Cover Image URL</label>
              <input
                type="url"
                value={editForm.coverImage}
                onChange={(e) => setEditForm({ ...editForm, coverImage: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">Description</label>
              <textarea
                rows={3}
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-surface-300 text-xs text-ink-900 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="pt-3 border-t border-surface-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditEvent(null)}
                className="px-5 py-2.5 rounded-xl border border-surface-200 text-ink-700 text-xs font-semibold hover:bg-surface-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={isSaving}
                className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow-sm"
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export default AiDiscoveryPanel
