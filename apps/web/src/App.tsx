import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/AuthContext'
import HomePage from './pages/HomePage'
import FindEventsPage from './pages/FindEventsPage'
import EventDetailPage from './pages/EventDetailPage'
import AttendeeAccountPage from './pages/AttendeeAccountPage'
import OrganizerDashboardPage from './pages/OrganizerDashboardPage'
import CreateEventWizardPage from './pages/CreateEventWizardPage'
import OrganizerCheckInPage from './pages/OrganizerCheckInPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 60 * 1000
    }
  }
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Discovery Journeys */}
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<FindEventsPage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />

            {/* Attendee Account & Ticketing */}
            <Route path="/account" element={<AttendeeAccountPage />} />
            <Route path="/tickets" element={<Navigate to="/account?tab=tickets" replace />} />

            {/* Organizer Dashboard & Event Operations */}
            <Route path="/organizer" element={<OrganizerDashboardPage />} />
            <Route path="/organizer/events/new" element={<CreateEventWizardPage />} />
            <Route path="/organizer/check-in" element={<OrganizerCheckInPage />} />
            <Route path="/create-event" element={<Navigate to="/organizer/events/new" replace />} />

            {/* Administrator Oversight */}
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
