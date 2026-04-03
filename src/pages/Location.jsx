import { useState, useEffect } from 'react'
import Card from '../components/Card'
import './Location.css'

// Location and nursery page showing map, address, photos, and details
function Location() {
  const [locationData, setLocationData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Default location data (optional: load from Firestore `locations` collection later)
  useEffect(() => {
    const defaultLocation = {
      name: 'Mumbai Tree Plantation Nursery',
      address: 'Green Valley Area, Near Bandra-Kurla Complex, Mumbai, Maharashtra 400051',
      coordinates: {
        lat: 19.0760,
        lng: 72.8777
      },
      phone: '+91 98765 43210',
      email: 'info@mumbaitrees.org',
      hours: 'Monday - Saturday: 8:00 AM - 6:00 PM',
      description: 'Our nursery is where we grow and nurture saplings before each planting drive. Visit us to see the process and learn more about tree planting.',
      photos: [
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
        'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
        'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800'
      ]
    }
    
    setLocationData(defaultLocation)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="location-loading">
        <div className="loading-spinner">🌱</div>
        <p>Loading location information...</p>
      </div>
    )
  }

  if (!locationData) {
    return (
      <div className="location-error">
        <Card>
          <p>Location information not available.</p>
        </Card>
      </div>
    )
  }

  // Google Maps embed URL
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${locationData.coordinates.lat},${locationData.coordinates.lng}`

  return (
    <div className="location">
      <div className="location-header">
        <h1 className="location-title">Nursery & Location</h1>
        <p className="location-subtitle">
          Visit our nursery and planting locations
        </p>
      </div>

      {/* Main location card */}
      <Card className="location-main-card">
        <h2 className="location-name">{locationData.name}</h2>
        <p className="location-description">{locationData.description}</p>
      </Card>

      {/* Map section */}
      <Card className="location-map-card">
        <h3 className="card-section-title">Location Map</h3>
        <div className="map-container">
          {/* Using a simple iframe for Google Maps */}
          {/* Replace YOUR_GOOGLE_MAPS_API_KEY with your actual API key */}
          <iframe
            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.5!2d${locationData.coordinates.lng}!3d${locationData.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzMzLjYiTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin`}
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: 'var(--radius-md)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nursery Location"
          ></iframe>
          <p className="map-note">
            Note: For a fully functional map, add your Google Maps API key in the Location.jsx file
          </p>
        </div>
      </Card>

      {/* Contact information */}
      <div className="location-info-grid">
        <Card className="location-info-card">
          <h3 className="card-section-title">📍 Address</h3>
          <p className="location-info-text">{locationData.address}</p>
        </Card>

        <Card className="location-info-card">
          <h3 className="card-section-title">📞 Contact</h3>
          <p className="location-info-text">
            <strong>Phone:</strong> {locationData.phone}
          </p>
          <p className="location-info-text">
            <strong>Email:</strong> {locationData.email}
          </p>
        </Card>

        <Card className="location-info-card">
          <h3 className="card-section-title">🕐 Visiting Hours</h3>
          <p className="location-info-text">{locationData.hours}</p>
        </Card>
      </div>

      {/* Photo gallery */}
      <Card className="location-photos-card">
        <h3 className="card-section-title">Nursery Photos</h3>
        <div className="location-photos-grid">
          {locationData.photos.map((photo, index) => (
            <div key={index} className="location-photo">
              <img src={photo} alt={`Nursery photo ${index + 1}`} />
            </div>
          ))}
        </div>
      </Card>

      {/* Additional information */}
      <Card className="location-additional-card">
        <h3 className="card-section-title">About Our Nursery</h3>
        <div className="location-additional-content">
          <p>
            Our nursery is the heart of our initiative. Here, we carefully select 
            native tree species that are well-suited to Mumbai's climate and soil conditions.
          </p>
          <p>
            We work with local experts to ensure that every sapling is healthy and ready 
            for planting. Before each drive, volunteers can visit the nursery to see 
            the saplings and learn about the species we'll be planting.
          </p>
          <p>
            If you're interested in visiting or volunteering at the nursery, please 
            contact us using the information above. We welcome visitors during our 
            operating hours!
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Location
