import { useState, useEffect } from 'react'
import { fetchGalleryItems as loadGalleryFromDb } from '../lib/db'
import Card from '../components/Card'
import './Gallery.css'

// Gallery page showing photos and videos from past drives
function Gallery() {
  const [galleryItems, setGalleryItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedItem, setSelectedItem] = useState(null)

  // Fetch gallery items from Firestore
  useEffect(() => {
    fetchGalleryItems()
  }, [])

  const fetchGalleryItems = async () => {
    try {
      const data = await loadGalleryFromDb()
      setGalleryItems(data || [])
    } catch (error) {
      console.error('Error fetching gallery items:', error)
    } finally {
      setLoading(false)
    }
  }

  // Handle item click to show full view
  const handleItemClick = (item) => {
    setSelectedItem(item)
  }

  // Close full view
  const closeFullView = () => {
    setSelectedItem(null)
  }

  if (loading) {
    return (
      <div className="gallery-loading">
        <div className="loading-spinner">📸</div>
        <p>Loading gallery...</p>
      </div>
    )
  }

  return (
    <div className="gallery">
      <div className="gallery-header">
        <h1 className="gallery-title">Community Gallery</h1>
        <p className="gallery-subtitle">
          Photos and videos from our tree planting drives
        </p>
      </div>

      {galleryItems.length === 0 ? (
        <Card className="gallery-empty">
          <p>No gallery items yet. Check back after our next drive!</p>
        </Card>
      ) : (
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <Card
              key={item.id}
              className="gallery-item"
              onClick={() => handleItemClick(item)}
            >
              {item.type === 'video' ? (
                <div className="gallery-video">
                  <video
                    src={item.url}
                    poster={item.thumbnail_url}
                    className="gallery-media"
                  />
                  <div className="gallery-play-icon">▶</div>
                </div>
              ) : (
                <img
                  src={item.url}
                  alt={item.caption || 'Gallery image'}
                  className="gallery-media"
                />
              )}
              <div className="gallery-item-info">
                {item.caption && (
                  <p className="gallery-caption">{item.caption}</p>
                )}
                {item.event_id && (
                  <p className="gallery-event">
                    From: {item.event_title || 'Tree Planting Drive'}
                  </p>
                )}
                <p className="gallery-date">
                  {new Date(item.created_at).toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Full view modal */}
      {selectedItem && (
        <div className="gallery-modal" onClick={closeFullView}>
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-modal-close" onClick={closeFullView}>
              ×
            </button>
            {selectedItem.type === 'video' ? (
              <video
                src={selectedItem.url}
                controls
                autoPlay
                className="gallery-modal-media"
              />
            ) : (
              <img
                src={selectedItem.url}
                alt={selectedItem.caption || 'Gallery image'}
                className="gallery-modal-media"
              />
            )}
            {selectedItem.caption && (
              <div className="gallery-modal-info">
                <p className="gallery-modal-caption">{selectedItem.caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
