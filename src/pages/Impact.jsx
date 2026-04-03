import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchAllRegistrations, fetchAllEventsOrdered } from '../lib/db'
import Card from '../components/Card'
import Button from '../components/Button'
import './Impact.css'

// Impact tracker page showing total trees, volunteers, and upcoming drives
function Impact() {
  const [stats, setStats] = useState({
    totalTrees: 0,
    totalVolunteers: 0,
    totalEvents: 0
  })
  const [upcomingDrives, setUpcomingDrives] = useState([])
  const [loading, setLoading] = useState(true)

  // Fetch impact data
  useEffect(() => {
    fetchImpactData()
  }, [])

  const fetchImpactData = async () => {
    try {
      const registrations = await fetchAllRegistrations()

      const uniqueVolunteers = new Set()
      registrations?.forEach((reg) => {
        if (reg.email) uniqueVolunteers.add(reg.email)
        if (reg.phone) uniqueVolunteers.add(reg.phone)
      })

      const events = await fetchAllEventsOrdered()

      // Filter upcoming drives
      const upcoming = events?.filter(event => {
        const eventDate = new Date(event.date)
        return eventDate >= new Date()
      }) || []

      setStats({
        totalTrees: registrations?.length || 0,
        totalVolunteers: uniqueVolunteers.size,
        totalEvents: events?.length || 0
      })
      setUpcomingDrives(upcoming)
    } catch (error) {
      console.error('Error fetching impact data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="impact-loading">
        <div className="loading-spinner">📊</div>
        <p>Loading impact data...</p>
      </div>
    )
  }

  return (
    <div className="impact">
      <div className="impact-header">
        <h1 className="impact-title">Our Impact</h1>
        <p className="impact-subtitle">
          Tracking our progress in making Mumbai greener
        </p>
      </div>

      {/* Stats section */}
      <section className="impact-stats">
        <Card className="stat-card-large">
          <div className="stat-number-large">{stats.totalTrees}</div>
          <div className="stat-label-large">Trees Planted</div>
          <p className="stat-description">
            Each registration equals one tree planted. Together, we're making a difference!
          </p>
        </Card>

        <div className="stats-grid">
          <Card className="card-stat">
            <div className="card-stat-number">{stats.totalVolunteers}</div>
            <div className="card-stat-label">Active Volunteers</div>
          </Card>
          <Card className="card-stat">
            <div className="card-stat-number">{stats.totalEvents}</div>
            <div className="card-stat-label">Drives Completed</div>
          </Card>
          <Card className="card-stat">
            <div className="card-stat-number">{upcomingDrives.length}</div>
            <div className="card-stat-label">Upcoming Drives</div>
          </Card>
        </div>
      </section>

      {/* Upcoming drives section */}
      <section className="upcoming-drives-section">
        <h2 className="section-title">Upcoming Drives</h2>
        
        {upcomingDrives.length === 0 ? (
          <Card className="empty-state">
            <p>No upcoming drives scheduled. Check back soon!</p>
          </Card>
        ) : (
          <div className="drives-list">
            {upcomingDrives.map((drive) => (
              <Card key={drive.id} className="drive-card">
                <div className="drive-card-content">
                  <h3 className="drive-card-title">{drive.title}</h3>
                  <div className="drive-card-details">
                    <p className="drive-card-date">
                      📅 {new Date(drive.date).toLocaleDateString('en-IN', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="drive-card-time">🕐 {drive.time}</p>
                    <p className="drive-card-location">📍 {drive.location}</p>
                  </div>
                  {drive.description && (
                    <p className="drive-card-description">
                      {drive.description.substring(0, 200)}
                      {drive.description.length > 200 ? '...' : ''}
                    </p>
                  )}
                  <Link to={`/drive/${drive.id}`}>
                    <Button variant="primary">View Details & Register</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Impact message */}
      <section className="impact-message">
        <Card className="impact-message-card">
          <h2>Together We Grow</h2>
          <p>
            Every tree we plant is a step towards a greener, healthier Mumbai. 
            Our community-driven initiative brings together people from all walks of life 
            to make a lasting impact on our environment.
          </p>
          <p>
            Join us in our mission to plant more trees, one drive at a time. 
            Your participation matters!
          </p>
        </Card>
      </section>
    </div>
  )
}

export default Impact
