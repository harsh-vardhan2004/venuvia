import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { AuthModal } from '../components/AuthModal'
import { eventsApi } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { INDIAN_CITIES, EVENT_CATEGORIES, EventFormat, EventStatus, TicketTypeCategory } from '@venuvia/shared'
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Plus,
  Trash2,
  Calendar,
  MapPin,
  Ticket,
  FileText
} from 'lucide-react'

export const CreateEventWizardPage: React.FC = () => {
  const { user, loginAsDemo } = useAuth()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isOrganizer = user?.role === 'ORGANIZER' || user?.role === 'ADMIN'

  const fillSampleData = () => {
    setTitle('Bengaluru AI & Web3 Innovators Summit 2026')
    setCategory('Technology')
    setFormat(EventFormat.IN_PERSON)
    setCity('Bengaluru')
    const start = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    const end = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000)
    setStartAt(start.toISOString().slice(0, 16))
    setEndAt(end.toISOString().slice(0, 16))
    setVenueName('The Lalit Ashok, Grand Ballroom')
    setVenueAddress('Kumara Krupa High Grounds, Bengaluru, Karnataka 560001')
    setShortDescription('South Asia’s premier gathering of AI founders, builders, and venture capitalists.')
    setDescription('Join 500+ elite engineers, researchers, and founders for deep-dive technical keynotes, hands-on agentic workflows, venture pitch rounds, and an evening networking reception with rooftop catering.')
    setCoverImage('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80')
    setPolicies('Cancellations with full refund allowed up to 48 hours prior to the event.')
    setTicketTypes([
      {
        name: 'Early Bird Pass',
        description: 'Full conference access + attendee networking lounge',
        category: TicketTypeCategory.PAID,
        price: 999,
        capacity: 150,
        minPerOrder: 1,
        maxPerOrder: 4
      },
      {
        name: 'VIP Founder & Investor Pass',
        description: 'Keynotes, VIP lounge networking, private dinner & reserved seating',
        category: TicketTypeCategory.VIP,
        price: 2999,
        capacity: 50,
        minPerOrder: 1,
        maxPerOrder: 2
      }
    ])
  }

  // Step 1: Basics
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Technology')
  const [format, setFormat] = useState<EventFormat>(EventFormat.IN_PERSON)
  const [city, setCity] = useState('Bengaluru')

  // Step 2: Date & Venue
  const [startAt, setStartAt] = useState('')
  const [endAt, setEndAt] = useState('')
  const [venueName, setVenueName] = useState('')
  const [venueAddress, setVenueAddress] = useState('')
  const [onlineUrl, setOnlineUrl] = useState('')

  // Step 3: Description & Cover
  const [shortDescription, setShortDescription] = useState('')
  const [description, setDescription] = useState('')
  const [coverImage, setCoverImage] = useState(
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80'
  )
  const [policies, setPolicies] = useState('Cancellations allowed up to 48 hours prior to the event.')

  // Step 4: Ticket Types
  const [ticketTypes, setTicketTypes] = useState([
    {
      name: 'General Admission',
      description: 'Standard event entry pass',
      category: TicketTypeCategory.PAID,
      price: 499,
      capacity: 100,
      minPerOrder: 1,
      maxPerOrder: 5
    }
  ])

  const addTicketType = () => {
    setTicketTypes([
      ...ticketTypes,
      {
        name: 'VIP Pass',
        description: 'Priority seating and lounge access',
        category: TicketTypeCategory.VIP,
        price: 1499,
        capacity: 25,
        minPerOrder: 1,
        maxPerOrder: 2
      }
    ])
  }

  const removeTicketType = (index: number) => {
    if (ticketTypes.length <= 1) return
    setTicketTypes(ticketTypes.filter((_, i) => i !== index))
  }

  const updateTicketType = (index: number, field: string, value: any) => {
    const updated = [...ticketTypes]
    updated[index] = { ...updated[index], [field]: value }
    setTicketTypes(updated)
  }

  const handleSubmit = async (publishImmediately: boolean) => {
    setError(null)
    setIsSubmitting(true)

    try {
      const payload = {
        title,
        shortDescription: shortDescription || undefined,
        description,
        category,
        format,
        status: publishImmediately ? EventStatus.PUBLISHED : EventStatus.DRAFT,
        city,
        venueName: venueName || undefined,
        venueAddress: venueAddress || undefined,
        onlineUrl: onlineUrl || undefined,
        startAt: new Date(startAt || Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        endAt: new Date(endAt || Date.now() + 7 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString(),
        timezone: 'Asia/Kolkata',
        coverImage,
        galleryImages: [],
        faqs: [],
        policies,
        ticketTypes: ticketTypes.map((t) => ({
          ...t,
          price: Number(t.price),
          capacity: Number(t.capacity),
          minPerOrder: Number(t.minPerOrder),
          maxPerOrder: Number(t.maxPerOrder),
          requiresSeating: false
        }))
      }

      const created = await eventsApi.create(payload)
      navigate(`/events/${created.slug || created.id}`)
    } catch (err: any) {
      setError(err.response?.data?.error?.message || err.message || 'Event creation failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface-50 text-ink-900 font-sans">
      <Navbar />
      <AuthModal />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Wizard Steps Header */}
        <div className="mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand-600">
            MULTI-STEP EVENT BUILDER
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 brand-font mt-0.5">
            Create an Event
          </h1>

          <div className="flex items-center gap-2 mt-6">
            {[1, 2, 3, 4, 5].map((s) => (
              <div key={s} className="flex-1 flex items-center">
                <div
                  className={`h-2 flex-1 rounded-full transition-all ${
                    step >= s ? 'bg-brand-500' : 'bg-surface-200'
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[11px] font-bold text-ink-500 mt-2">
            <span className={step === 1 ? 'text-brand-600' : ''}>1. Basics</span>
            <span className={step === 2 ? 'text-brand-600' : ''}>2. Date & Venue</span>
            <span className={step === 3 ? 'text-brand-600' : ''}>3. Story & Media</span>
            <span className={step === 4 ? 'text-brand-600' : ''}>4. Tickets</span>
            <span className={step === 5 ? 'text-brand-600' : ''}>5. Review & Publish</span>
          </div>
        </div>

        {/* Organizer Account Status Notice */}
        {!isOrganizer ? (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-amber-200 text-amber-900 font-bold flex items-center justify-center text-xs">
                PRO
              </span>
              <div>
                <p className="text-xs font-bold text-amber-900">Organizer account recommended</p>
                <p className="text-[11px] text-amber-700">
                  {user
                    ? `You are signed in as ${user.name} (${user.role}). Publishing events requires an Organizer account.`
                    : 'Sign in with an Organizer profile to publish and manage ticketing.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => loginAsDemo('organizer')}
              className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>1-Click Organizer Demo</span>
            </button>
          </div>
        ) : (
          <div className="mb-6 px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs text-emerald-800 animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="font-semibold">
                Signed in as <strong>{user?.name}</strong> ({user?.organizationName || 'Verified Organizer'})
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
              Ready to Publish
            </span>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
            {error}
          </div>
        )}

        <div className="p-8 rounded-3xl bg-white border border-surface-200 shadow-sm">
          {/* Step 1: Basics */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-ink-900 brand-font">1. Basic Information</h3>
                <button
                  type="button"
                  onClick={fillSampleData}
                  className="px-3 py-1.5 rounded-xl bg-surface-100 hover:bg-brand-50 hover:text-brand-600 text-ink-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                  <span>Fill Sample Event</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. India AI & DeepTech Summit 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-surface-300 text-sm font-semibold focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-xs font-semibold focus:border-brand-500 focus:outline-none"
                  >
                    {EVENT_CATEGORIES.filter((c) => c !== 'All events').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Format *</label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value as EventFormat)}
                    className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-xs font-semibold focus:border-brand-500 focus:outline-none"
                  >
                    <option value={EventFormat.IN_PERSON}>In-Person Event</option>
                    <option value={EventFormat.ONLINE}>Online / Webinar</option>
                    <option value={EventFormat.HYBRID}>Hybrid</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">City *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-xs font-semibold focus:border-brand-500 focus:outline-none"
                  >
                    {INDIAN_CITIES.filter((c) => c !== 'All cities').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Location */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-ink-900 brand-font">2. Date & Venue Location</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Start Date & Time</label>
                  <input
                    type="datetime-local"
                    value={startAt}
                    onChange={(e) => setStartAt(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-xs font-semibold focus:border-brand-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">End Date & Time</label>
                  <input
                    type="datetime-local"
                    value={endAt}
                    onChange={(e) => setEndAt(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-xs font-semibold focus:border-brand-500 focus:outline-none"
                  />
                </div>
              </div>

              {format !== EventFormat.ONLINE ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1.5">Venue Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Jio World Garden BKC"
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1.5">Full Street Address</label>
                    <input
                      type="text"
                      placeholder="e.g. Bandra Kurla Complex, Bandra East, Mumbai"
                      value={venueAddress}
                      onChange={(e) => setVenueAddress(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1.5">Online Stream / Zoom URL</label>
                  <input
                    type="url"
                    placeholder="https://meet.google.com/xyz or Zoom link"
                    value={onlineUrl}
                    onChange={(e) => setOnlineUrl(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {/* Step 3: Story & Media */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-ink-900 brand-font">3. Event Story & Imagery</h3>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Short Summary</label>
                <input
                  type="text"
                  placeholder="A one-sentence highlight of your event (up to 140 chars)"
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Full Description *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Share the schedule, lineup, speakers, and why attendees should come..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-4 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-700 mb-1.5">Cover Image URL *</label>
                <input
                  type="url"
                  required
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-surface-300 text-sm focus:border-brand-500 focus:outline-none"
                />
                {coverImage && (
                  <div className="mt-3 w-48 h-28 rounded-xl overflow-hidden border border-surface-200">
                    <img src={coverImage} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Ticket Configuration */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-ink-900 brand-font">4. Ticket Types</h3>
                  <p className="text-xs text-ink-500">Configure free or paid passes for your attendees</p>
                </div>
                <button
                  type="button"
                  onClick={addTicketType}
                  className="px-3 py-1.5 rounded-xl bg-surface-100 hover:bg-surface-200 text-xs font-bold text-ink-800 flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Ticket Type</span>
                </button>
              </div>

              <div className="space-y-4">
                {ticketTypes.map((t, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-surface-200 bg-surface-50 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-ink-700 font-mono">Ticket #{idx + 1}</span>
                      {ticketTypes.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeTicketType(idx)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-ink-600 mb-1">Pass Name</label>
                        <input
                          type="text"
                          value={t.name}
                          onChange={(e) => updateTicketType(idx, 'name', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-surface-300 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-ink-600 mb-1">Price (₹ INR, 0 = Free)</label>
                        <input
                          type="number"
                          min="0"
                          value={t.price}
                          onChange={(e) => updateTicketType(idx, 'price', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-surface-300 text-xs font-mono bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-ink-600 mb-1">Total Capacity</label>
                        <input
                          type="number"
                          min="1"
                          value={t.capacity}
                          onChange={(e) => updateTicketType(idx, 'capacity', e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-surface-300 text-xs font-mono bg-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Review & Publish */}
          {step === 5 && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-ink-900 brand-font">5. Review & Confirm</h3>

              <div className="p-5 rounded-2xl bg-surface-50 border border-surface-200 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-ink-500">Event Title:</span>
                  <span className="font-bold text-ink-900">{title || 'Untitled Event'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-500">City / Format:</span>
                  <span className="font-semibold text-ink-800">{city} • {format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-500">Ticket Passes:</span>
                  <span className="font-semibold text-ink-800">{ticketTypes.length} Ticket Option(s)</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleSubmit(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-surface-300 text-ink-800 font-semibold text-sm hover:bg-surface-100 transition-colors"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  disabled={isSubmitting || !title || !description}
                  onClick={() => handleSubmit(true)}
                  className="flex-1 py-3 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Publish Event to Marketplace</span>
                </button>
              </div>
            </div>
          )}

          {/* Bottom Step Navigation Bar */}
          <div className="mt-8 pt-6 border-t border-surface-200 flex justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-xl border border-surface-300 text-ink-700 text-xs font-semibold flex items-center gap-1.5 hover:bg-surface-50"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : <div />}

            {step < 5 && (
              <button
                type="button"
                disabled={step === 1 && !title}
                onClick={() => setStep(step + 1)}
                className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm disabled:opacity-40"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
export default CreateEventWizardPage
