import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchEventsOrdered, fetchAllRegistrations } from '../lib/db'
import Card from '../components/Card'
import Button from '../components/Button'
import './Home.css'

// Home page with social feed style layout
// Shows monthly posters, photos, videos, updates, and impact stats
function Home() {
  const [events, setEvents] = useState([])
  const [stats, setStats] = useState({
    totalTrees: 0,
    totalVolunteers: 0,
    upcomingDrives: 0
  })
  const [loading, setLoading] = useState(true)

  // Fetch events and stats when component mounts
  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const eventsData = await fetchEventsOrdered(5)
      const volunteersData = await fetchAllRegistrations()

      const uniqueVolunteers = new Set()
      volunteersData?.forEach((reg) => {
        if (reg.email) uniqueVolunteers.add(reg.email)
        if (reg.phone) uniqueVolunteers.add(reg.phone)
      })

      // Count upcoming drives (events with future dates)
      const upcomingCount = eventsData?.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate >= new Date()
      }).length || 0

      setEvents(eventsData || [])
      setStats({
        totalTrees: volunteersData?.length || 0,
        totalVolunteers: uniqueVolunteers.size,
        upcomingDrives: upcomingCount
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner">🌳</div>
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="home">
      {/* Hero section with impact stats */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Mumbai Tree Plantation Initiative</h1>
          <p className="hero-subtitle">
            Join us every month to plant trees and grow a greener Mumbai
          </p>
          
          {/* Impact stats cards */}
          <div className="stats-grid">
            <Card className="card-stat">
              <div className="card-stat-number">{stats.totalTrees}</div>
              <div className="card-stat-label">Trees Planted</div>
            </Card>
            <Card className="card-stat">
              <div className="card-stat-number">{stats.totalVolunteers}</div>
              <div className="card-stat-label">Volunteers</div>
            </Card>
            <Card className="card-stat">
              <div className="card-stat-number">{stats.upcomingDrives}</div>
              <div className="card-stat-label">Upcoming Drives</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Social feed section */}
      <section className="feed-section">
        <h2 className="section-title">Monthly Drives</h2>
        
        {events.length === 0 ? (
          <Card className="empty-state">
            <p>No drives scheduled yet. Check back soon!</p>
          </Card>
        ) : (
          <div className="feed-grid">
            {events.map((event) => (
              <Card key={event.id} className="feed-card">
                {event.poster_url && (
                  <div className="feed-card-image">
                    <img src={event.poster_url} alt={event.title} />
                  </div>
                )}
                <div className="feed-card-content">
                  <h3 className="feed-card-title">{event.title}</h3>
                  <p className="feed-card-date">
                    📅 {new Date(event.date).toLocaleDateString('en-IN', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                  <p className="feed-card-time">🕐 {event.time}</p>
                  <p className="feed-card-location">📍 {event.location}</p>
                  {event.description && (
                    <p className="feed-card-description">
                      {event.description.substring(0, 150)}
                      {event.description.length > 150 ? '...' : ''}
                    </p>
                  )}
                  <Link to={`/drive/${event.id}`}>
                    <Button variant="primary">View Details & Register</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Quick links section */}
      <section className="quick-links">
        <Link to="/gallery">
          <Card className="quick-link-card">
            <div className="quick-link-icon">📸</div>
            <h3>Community Gallery</h3>
            <p>See photos and videos from past drives</p>
          </Card>
        </Link>
        <Link to="/impact">
          <Card className="quick-link-card">
            <div className="quick-link-icon">📊</div>
            <h3>Impact Tracker</h3>
            <p>Track our progress and upcoming drives</p>
          </Card>
        </Link>
        <Link to="/location">
          <Card className="quick-link-card">
            <div className="quick-link-icon">🌱</div>
            <h3>Nursery & Location</h3>
            <p>Visit our nursery and planting locations</p>
          </Card>
        </Link>
      </section>
    </div>
  )
}

export default Home
