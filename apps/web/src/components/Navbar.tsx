
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="Venuvia home">
        <span className="brand-mark">v.</span>
        <span className="brand-name">Venuvia</span>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/">Discover</Link>
        <Link to="/events">Find events</Link>
        <Link to="/create-event">Create events</Link>
        <Link to="/tickets">Find my tickets</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="nav-actions">
        <Link className="sign-in-button" to="/login">
          Log in
        </Link>
      </div>
    </header>
  )
}
