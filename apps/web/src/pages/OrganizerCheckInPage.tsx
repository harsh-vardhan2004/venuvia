import React, { useState, useEffect } from 'react'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { ticketsApi, organizerApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import {
  QrCode,
  CheckCircle2,
  AlertOctagon,
  Search,
  Download,
  Users,
  Check,
  X,
  ScanLine
} from 'lucide-react'

export const OrganizerCheckInPage: React.FC = () => {
  const { user } = useAuth()

  const [events, setEvents] = useState<any[]>([])
  const [selectedEventId, setSelectedEventId] = useState<string>('')
  const [attendees, setAttendees] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [ticketInput, setTicketInput] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  // Verification result banner
  const [scanResult, setScanResult] = useState<{
    success: boolean
    message: string
    ticket?: any
    errorDetails?: any
  } | null>(null)

  useEffect(() => {
    if (user) {
      organizerApi.getEvents().then((data) => {
        setEvents(data || [])
        if (data && data.length > 0) {
          setSelectedEventId(data[0].id)
        }
      })
    }
  }, [user])

  const loadAttendees = async () => {
    if (!selectedEventId) return
    try {
      const data = await organizerApi.getAttendees(selectedEventId, searchQuery)
      setAttendees(data || [])
    } catch {}
  }

  useEffect(() => {
    loadAttendees()
  }, [selectedEventId, searchQuery])

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!ticketInput.trim()) return

    setIsVerifying(true)
    setScanResult(null)

    try {
      const res = await ticketsApi.checkIn(ticketInput.trim(), selectedEventId || undefined)
      setScanResult({
        success: true,
        message: res.message || 'Check-in confirmed!',
        ticket: res.ticket
      })
      setTicketInput('')
      loadAttendees() // Refresh roster
    } catch (err: any) {
      const errMsg = err.response?.data?.error?.message || err.message || 'Check-in failed'
      const details = err.response?.data?.error?.details
      setScanResult({
        success: false,
        message: errMsg,
        errorDetails: details
      })
    } finally {
      setIsVerifying(false)
    }
  }

  const exportCSV = () => {
    if (attendees.length === 0) return
    const headers = ['Ticket Number', 'Attendee Name', 'Attendee Email', 'Ticket Type', 'Status', 'Checked In At', 'Purchased At']
    const rows = attendees.map((a) => [
      a.ticketNumber,
      `"${a.attendeeName}"`,
      a.attendeeEmail,
      `"${a.ticketTypeName}"`,
      a.status,
      a.checkedInAt || 'Not Checked In',
      a.purchasedAt
    ])

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `attendees-${selectedEventId}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const checkedInCount = attendees.filter((a) => a.status === 'CHECKED_IN').length

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-brand-600">
                EVENT-DAY OPERATIONS
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-0.5">
              Live Gate Check-in Desk
            </h1>
          </div>

          {/* Event Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-ink-600">Active Event:</span>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="px-3 py-2 rounded-xl border border-surface-300 bg-white text-xs font-bold text-ink-900 focus:outline-none focus:border-brand-500 shadow-sm"
            >
              {events.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Top Scan Terminal & Live Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* Scanner Input Card */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-surface-200 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-ink-900">
              <ScanLine className="w-5 h-5 text-brand-500" />
              <h3 className="text-lg font-bold brand-font">Scan or Enter Ticket ID</h3>
            </div>

            <form onSubmit={handleScanSubmit} className="flex gap-2">
              <input
                type="text"
                autoFocus
                placeholder="Scan barcode / paste TKT-..."
                value={ticketInput}
                onChange={(e) => setTicketInput(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-surface-300 text-sm font-mono font-bold focus:border-brand-500 focus:outline-none uppercase"
              />
              <button
                type="submit"
                disabled={isVerifying}
                className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm shadow-md transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <span>{isVerifying ? 'Verifying...' : 'Verify Pass'}</span>
              </button>
            </form>

            {/* Quick Demo Scan Buttons for instant evaluation */}
            {attendees.length > 0 && (
              <div className="pt-2 flex items-center gap-2 flex-wrap text-xs">
                <span className="text-ink-400 font-semibold text-[11px]">Quick Test:</span>
                {attendees.slice(0, 3).map((a) => (
                  <button
                    key={a.ticketNumber}
                    type="button"
                    onClick={() => setTicketInput(a.ticketNumber)}
                    className="px-2.5 py-1 rounded-lg border border-surface-200 hover:border-brand-400 bg-surface-50 text-[11px] font-mono font-medium text-ink-700"
                  >
                    {a.ticketNumber} ({a.attendeeName.split(' ')[0]})
                  </button>
                ))}
              </div>
            )}

            {/* Scan Feedback Banner */}
            {scanResult && (
              <div
                className={`p-4 rounded-2xl border transition-all animate-fade-in ${
                  scanResult.success
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                <div className="flex items-start gap-3">
                  {scanResult.success ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertOctagon className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h4 className="font-bold text-sm">
                      {scanResult.success ? 'ENTRY GRANTED' : 'ENTRY REJECTED'}
                    </h4>
                    <p className="text-xs mt-0.5 font-medium">{scanResult.message}</p>

                    {scanResult.ticket && (
                      <div className="mt-2 text-xs space-y-0.5 font-mono text-emerald-800">
                        <p>Attendee: {scanResult.ticket.attendeeName}</p>
                        <p>Pass: {scanResult.ticket.ticketTypeName}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Gate Counters Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-surface-200 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-ink-400 uppercase tracking-wider">Gate Check-in Rate</p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-4xl font-extrabold text-ink-900 font-mono">
                  {checkedInCount}
                </span>
                <span className="text-base text-ink-500 font-semibold font-mono">
                  / {attendees.length} checked in
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-3 rounded-full bg-surface-100 overflow-hidden mt-4">
                <div
                  style={{
                    width: `${attendees.length > 0 ? (checkedInCount / attendees.length) * 100 : 0}%`
                  }}
                  className="h-full bg-emerald-500 rounded-full transition-all"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-surface-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-ink-600">Export Attendee Manifest:</span>
              <button
                type="button"
                onClick={exportCSV}
                className="px-4 py-2 rounded-xl bg-surface-100 hover:bg-surface-200 text-ink-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Attendee Manifest Table */}
        <div className="bg-white rounded-3xl border border-surface-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-surface-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-ink-900 brand-font">Attendee Roster</h3>
              <p className="text-xs text-ink-500 mt-0.5">Real-time gate scan records</p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-ink-400 absolute left-3 top-2.5" />
              <input
                type="search"
                placeholder="Search attendee or ticket..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-surface-300 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-50 border-b border-surface-200 text-ink-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-6">Ticket ID</th>
                  <th className="py-3 px-4">Attendee Name</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Pass Type</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-6 text-right">Gate Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {attendees.map((a) => (
                  <tr key={a.id} className="hover:bg-surface-50/50">
                    <td className="py-3.5 px-6 font-mono font-bold text-brand-600">
                      {a.ticketNumber}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-ink-900">{a.attendeeName}</td>
                    <td className="py-3.5 px-4 text-ink-500">{a.attendeeEmail}</td>
                    <td className="py-3.5 px-4 font-medium text-ink-700">{a.ticketTypeName}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          a.status === 'CHECKED_IN'
                            ? 'bg-blue-50 text-blue-700'
                            : a.status === 'VALID'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-surface-200 text-ink-600'
                        }`}
                      >
                        {a.status === 'CHECKED_IN' ? '✓ Checked In' : a.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono text-ink-500 text-[11px]">
                      {a.checkedInAt ? new Date(a.checkedInAt).toLocaleTimeString('en-IN') : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
export default OrganizerCheckInPage
