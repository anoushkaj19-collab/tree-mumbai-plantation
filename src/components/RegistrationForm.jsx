import { useState } from 'react'
import { insertRegistration } from '../lib/db'
import Button from './Button'
import './RegistrationForm.css'

// Registration form component for tree planting drives
// Props: eventId (the ID of the drive being registered for), onSuccess (callback)
function RegistrationForm({ eventId, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('') // Clear error on input change
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    // Validation: at least email or phone must be provided
    if (!formData.email && !formData.phone) {
      setError('Please provide either an email or phone number')
      setIsSubmitting(false)
      return
    }

    if (!formData.name.trim()) {
      setError('Please enter your name')
      setIsSubmitting(false)
      return
    }

    try {
      const row = await insertRegistration({
        eventId,
        name: formData.name.trim(),
        email: formData.email.trim() || null,
        phone: formData.phone.trim() || null,
      })

      setSuccess(true)

      if (onSuccess) {
        onSuccess(row)
      }

      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '' })
        setSuccess(false)
      }, 2000)

    } catch (err) {
      console.error('Registration error:', err)
      setError(err.message || 'Failed to register. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="registration-form-container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h3 className="form-title">Join the Drive</h3>
        <p className="form-subtitle">Help us plant more trees in Mumbai</p>

        {/* Name input */}
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            disabled={isSubmitting || success}
          />
        </div>

        {/* Email input */}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            disabled={isSubmitting || success}
          />
        </div>

        {/* Phone input */}
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            disabled={isSubmitting || success}
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="form-message form-error">
            {error}
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="form-message form-success">
            ✓ Registration successful! You'll receive a confirmation email shortly.
          </div>
        )}

        {/* Submit button */}
        <Button
          type="submit"
          variant="success"
          disabled={isSubmitting || success}
        >
          {isSubmitting ? 'Registering...' : success ? 'Registered!' : 'Confirm Participation'}
        </Button>

        <p className="form-note">
          * At least email or phone is required for confirmation
        </p>
      </form>
    </div>
  )
}

export default RegistrationForm
