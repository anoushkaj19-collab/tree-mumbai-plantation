import { BrowserRouter as Router, Routes, Route } from 'react-router-dom' 
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import DriveDetails from './pages/DriveDetails'
import Gallery from './pages/Gallery'
import Impact from './pages/Impact' 
import Location from './pages/Location'
import About from './pages/About'
import Login from './pages/Login'
import SignUp from './pages/SignUp'

// Main App component with routing
// This sets up all the routes for different pages in the application
function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/drive/:id" element={<DriveDetails />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/location" element={<Location />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  )
}

export default App
