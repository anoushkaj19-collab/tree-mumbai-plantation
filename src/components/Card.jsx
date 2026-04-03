import './Card.css'

// Reusable Card component for displaying content
// Props: children, className (for additional styling), onClick (optional)
function Card({ children, className = '', onClick }) {
  return (
    <div 
      className={`card ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </div>
  )
}

export default Card
