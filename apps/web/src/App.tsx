
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import FindEventsPage from './pages/FindEventsPage'
import Navbar from './components/Navbar'
import './App.css'

function ComingSoonPage({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <>
      <Navbar />
      <main className="find-events-page">
        <section className="find-events-heading">
          <p className="eyebrow">VENUVIA</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <LinkButton />
        </section>
      </main>
    </>
  )
}

function LinkButton() {
  return (
    <a className="search-button" href="/events">
      Explore events
    </a>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<FindEventsPage />} />
        <Route
          path="/create-event"
          element={
            <ComingSoonPage
              title="Bring your event to life"
              description="Create and manage events on Venuvia. We'll build your organizer tools next."
            />
          }
        />
        <Route
          path="/tickets"
          element={
            <ComingSoonPage
              title="Your tickets"
              description="Your bookings and upcoming events will appear here once ticket booking is connected."
            />
          }
        />
        <Route
          path="/about"
          element={
            <ComingSoonPage
              title="Experiences bring us together"
              description="Venuvia helps people discover events and find their next experience."
            />
          }
        />
        <Route
          path="/login"
          element={
            <ComingSoonPage
              title="Welcome back"
              description="We'll build your sign-in and registration experience next."
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
