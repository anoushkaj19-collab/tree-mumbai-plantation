import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Layout.css'

// Layout component that wraps all pages
// Provides navigation and consistent structure across the app
function Layout({ children }) {
  const { user, loading, signOut } = useAuth()
  const location = useLocation()
  
  // Check if current route is active for styling
  const isActive = (path) => location.pathname === path
  
  return (
    <div className="layout">
      {/* Navigation header */}
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-icon">🌳</span>
            <span className="logo-text">Mumbai Trees</span>
          </Link>
          
          <div className="header-right">
            <nav className="nav">
              <Link
                to="/"
                className={`nav-link ${isActive('/') ? 'active' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/gallery"
                className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
              >
                Gallery
              </Link>
              <Link
                to="/impact"
                className={`nav-link ${isActive('/impact') ? 'active' : ''}`}
              >
                Impact
              </Link>
              <Link
                to="/location"
                className={`nav-link ${isActive('/location') ? 'active' : ''}`}
              >
                Location
              </Link>
              <Link
                to="/about"
                className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              >
                About
              </Link>
            </nav>

            <div className="nav-auth">
              {loading ? null : user ? (
                <>
                  <span className="user-email" title={user.email}>
                    {user.email}
                  </span>
                  <button
                    type="button"
                    className="btn-nav-signout"
                    onClick={() => signOut()}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={`nav-link nav-auth-link ${isActive('/login') ? 'active' : ''}`}
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className={`nav-link nav-auth-link nav-auth-cta ${isActive('/signup') ? 'active' : ''}`}
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main content area */}
      <main className="main-content">
        {children}
      </main>
      
      {/* Footer */}
      <footer className="footer">
        <p>© 2024 Mumbai Tree Plantation Initiative. Growing together, one tree at a time.</p>
      </footer>
    </div>
  )
}

export default Layout
