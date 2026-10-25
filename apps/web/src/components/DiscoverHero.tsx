
import { useState, type FormEvent } from 'react'

type DiscoverHeroProps = {
  onSearch: (search: string, city: string) => void
}

export default function DiscoverHero({ onSearch }: DiscoverHeroProps) {
  const [search, setSearch] = useState('')
  const [city, setCity] = useState('All cities')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch(search, city)

    document.getElementById('event-grid')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="hero" id="discover">
      <div className="hero-content">
        <p className="hero-eyebrow">
          FIND YOUR NEXT EXPERIENCE
        </p>

        <h1>
          Life happens
          <br />
          <span>out there.</span>
        </h1>

        <p className="hero-description">
          Discover events, meet your people, and find something
          worth stepping out for.
        </p>

        <form className="search-panel" onSubmit={handleSubmit}>
          <label className="search-field">
            <span>WHAT ARE YOU INTO?</span>
            <input
              type="search"
              placeholder="Music, technology, workshops..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <label className="city-field">
            <span>WHERE?</span>
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              <option>All cities</option>
              <option>Delhi</option>
              <option>Noida</option>
              <option>Gurugram</option>
            </select>
          </label>

          <button className="search-button" type="submit">
            Find events <span aria-hidden="true">↗</span>
          </button>
        </form>

        <p className="hero-footnote">
          YOUR CITY IS FULL OF POSSIBILITIES.
        </p>
      </div>

      <div className="hero-decoration" aria-hidden="true">
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="hero-orbit hero-orbit-three" />
        <span className="hero-decoration-dot" />
      </div>
    </section>
  )
}
