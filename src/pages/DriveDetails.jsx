import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchEventById, fetchRegistrationsForEvent } from '../lib/db'
import Card from '../components/Card'
import Button from '../components/Button'
import RegistrationForm from '../components/RegistrationForm'
import './DriveDetails.css'

// Drive details page showing full information about a specific drive
// Includes registration form
function DriveDetails() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [showRegistration, setShowRegistration] = useState(false)

  // Fetch event details and registrations
  useEffect(() => {
    fetchEventDetails()
  }, [id])

  const fetchEventDetails = async () => {
    try {
      const eventData = await fetchEventById(id)
      const regData = await fetchRegistrationsForEvent(id)

      setEvent(eventData)
      setRegistrations(regData || [])
    } catch (error) {
      console.error('Error fetching event details:', error)
    } finally {
      setLoading(false)
    }
  }

  // Handle successful registration
  const handleRegistrationSuccess = () => {
    // Refresh registrations
    fetchEventDetails()
    setShowRegistration(false)
  }

  if (loading) {
    return (
      <div className="drive-details-loading">
        <div className="loading-spinner">🌳</div>
        <p>Loading drive details...</p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="drive-details-error">
        <Card>
          <h2>Drive Not Found</h2>
          <p>The drive you're looking for doesn't exist.</p>
          <Link to="/">
            <Button variant="primary">Back to Home</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const isPastEvent = new Date(event.date) < new Date()

  return (
    <div className="drive-details">
      {/* Back button */}
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      {/* Event header */}
      <div className="drive-header">
        {event.poster_url && (
          <div className="drive-poster">
            <img src={event.poster_url} alt={event.title} />
          </div>
        )}
        <div className="drive-header-content">
          <h1 className="drive-title">{event.title}</h1>
          {event.subtitle && (
            <p className="drive-subtitle">{event.subtitle}</p>
          )}
        </div>
      </div>

      {/* Event details card */}
      <Card className="drive-info-card">
        <div className="drive-info-grid">
          <div className="drive-info-item">
            <span className="drive-info-icon">📅</span>
            <div>
              <div className="drive-info-label">Date</div>
              <div className="drive-info-value">
                {new Date(event.date).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>

          <div className="drive-info-item">
            <span className="drive-info-icon">🕐</span>
            <div>
              <div className="drive-info-label">Time</div>
              <div className="drive-info-value">{event.time}</div>
            </div>
          </div>

          <div className="drive-info-item">
            <span className="drive-info-icon">📍</span>
            <div>
              <div className="drive-info-label">Location</div>
              <div className="drive-info-value">{event.location}</div>
            </div>
          </div>

          <div className="drive-info-item">
            <span className="drive-info-icon">👥</span>
            <div>
              <div className="drive-info-label">Registrations</div>
              <div className="drive-info-value">{registrations.length} people</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Description */}
      {event.description && (
        <Card className="drive-description-card">
          <h2>About This Drive</h2>
          <p className="drive-description">{event.description}</p>
        </Card>
      )}

      {/* Registration section */}
      {!isPastEvent ? (
        <Card className="drive-registration-card">
          <div className="registration-header">
            <h2>Join This Drive</h2>
            <p>Register now to participate in planting trees this month</p>
            <p className="registration-count">
              {registrations.length} {registrations.length === 1 ? 'person has' : 'people have'} already registered
            </p>
          </div>

          {!showRegistration ? (
            <div className="registration-cta">
              <Button
                variant="success"
                onClick={() => setShowRegistration(true)}
              >
                Register Now
              </Button>
            </div>
          ) : (
            <RegistrationForm
              eventId={event.id}
              onSuccess={handleRegistrationSuccess}
            />
          )}
        </Card>
      ) : (
        <Card className="drive-past-card">
          <h2>This Drive Has Passed</h2>
          <p>Thank you to everyone who participated! Check out our gallery to see photos from this event.</p>
          <Link to="/gallery">
            <Button variant="primary">View Gallery</Button>
          </Link>
        </Card>
      )}

      {/* Recent registrations */}
      {registrations.length > 0 && (
        <Card className="drive-registrations-card">
          <h2>Recent Registrations</h2>
          <div className="registrations-list">
            {registrations.slice(0, 10).map((reg) => (
              <div key={reg.id} className="registration-item">
                <div className="registration-name">{reg.name}</div>
                <div className="registration-time">
                  {new Date(reg.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export default DriveDetails
