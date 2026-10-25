import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { Navbar } from '../components/Navbar'
import { EventCard } from '../components/EventCard'
import { EventFormat, EventStatus } from '@venuvia/shared'

describe('Venuvia Frontend Component Tests', () => {
  it('renders Navbar with brand mark, title, and discovery links', () => {
    render(
      <AuthProvider>
        <BrowserRouter>
          <Navbar />
        </BrowserRouter>
      </AuthProvider>
    )

    expect(screen.getByText('Venuvia')).toBeInTheDocument()
    expect(screen.getByText('Find events')).toBeInTheDocument()
    expect(screen.getByText('Create events')).toBeInTheDocument()
    expect(screen.getByText('Find my tickets')).toBeInTheDocument()
  })

  it('renders EventCard with title, category, city, and formatted price', () => {
    const mockEvent = {
      id: 'evt-test-1',
      title: 'Sunburn Arena Mumbai 2026',
      slug: 'sunburn-arena-mumbai-2026',
      category: 'Music',
      format: EventFormat.IN_PERSON,
      status: EventStatus.PUBLISHED,
      city: 'Mumbai',
      startAt: new Date(Date.now() + 86400000).toISOString(),
      endAt: new Date(Date.now() + 90000000).toISOString(),
      coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745',
      lowestPrice: 1499,
      highestPrice: 3499,
      isFree: false,
      organizer: {
        id: 'org-1',
        name: 'Sunburn Live'
      }
    }

    render(
      <AuthProvider>
        <BrowserRouter>
          <EventCard event={mockEvent} />
        </BrowserRouter>
      </AuthProvider>
    )

    expect(screen.getByText('Sunburn Arena Mumbai 2026')).toBeInTheDocument()
    expect(screen.getByText('Music')).toBeInTheDocument()
    expect(screen.getByText('Mumbai')).toBeInTheDocument()
    expect(screen.getByText('From ₹1499')).toBeInTheDocument()
  })
})
