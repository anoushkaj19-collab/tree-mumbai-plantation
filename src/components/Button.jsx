import './Button.css'

// Reusable Button component with gradient styling
// Props: onClick, children, variant (primary, secondary, success), disabled
function Button({ onClick, children, variant = 'primary', disabled = false, type = 'button' }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

export default Button
