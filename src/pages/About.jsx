import Card from '../components/Card'
import Button from '../components/Button'
import { Link } from 'react-router-dom'
import './About.css'

// About page explaining the mission and initiative
function About() {
  return (
    <div className="about">
      <div className="about-header">
        <h1 className="about-title">About Us</h1>
        <p className="about-subtitle">
          Growing a greener Mumbai, one tree at a time
        </p>
      </div>

      {/* Mission section */}
      <Card className="about-mission-card">
        <h2 className="about-section-title">Our Mission</h2>
        <p className="about-text">
          The Mumbai Tree Plantation Initiative is a community-driven effort to 
          increase green cover in Mumbai and combat environmental challenges. 
          We believe that every tree planted is a step towards a healthier, 
          more sustainable future for our city.
        </p>
        <p className="about-text">
          Our mission is simple: bring together passionate individuals who want 
          to make a difference. Through monthly tree planting drives, we create 
          opportunities for people to contribute to environmental conservation 
          while building a stronger, more connected community.
        </p>
      </Card>

      {/* How it works section */}
      <Card className="about-how-it-works">
        <h2 className="about-section-title">How It Works</h2>
        <div className="how-it-works-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3 className="step-title">Monthly Drives</h3>
            <p className="step-description">
              We organize tree planting drives every month at various locations 
              across Mumbai. Each drive is announced with details about date, 
              time, and location.
            </p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3 className="step-title">Register to Participate</h3>
            <p className="step-description">
              Anyone can register for a drive through our website. The number of 
              trees we plant equals the number of people who register, making 
              every registration count.
            </p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3 className="step-title">Plant Together</h3>
            <p className="step-description">
              On the day of the drive, volunteers come together to plant trees. 
              We provide all necessary tools and guidance. No prior experience needed!
            </p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h3 className="step-title">Track Impact</h3>
            <p className="step-description">
              We track every tree planted and every volunteer who participates. 
              You can see our collective impact grow over time on our Impact page.
            </p>
          </div>
        </div>
      </Card>

      {/* Values section */}
      <Card className="about-values-card">
        <h2 className="about-section-title">Our Values</h2>
        <div className="values-grid">
          <div className="value-item">
            <div className="value-icon">🌱</div>
            <h3 className="value-title">Sustainability</h3>
            <p className="value-description">
              We focus on native species and sustainable planting practices that 
              ensure long-term growth and environmental benefits.
            </p>
          </div>
          <div className="value-item">
            <div className="value-icon">🤝</div>
            <h3 className="value-title">Community</h3>
            <p className="value-description">
              We believe in the power of community. Together, we can achieve 
              more than any individual could alone.
            </p>
          </div>
          <div className="value-item">
            <div className="value-icon">📈</div>
            <h3 className="value-title">Transparency</h3>
            <p className="value-description">
              We maintain complete transparency about our activities, impact, 
              and progress. Every tree and volunteer is counted.
            </p>
          </div>
          <div className="value-item">
            <div className="value-icon">❤️</div>
            <h3 className="value-title">Passion</h3>
            <p className="value-description">
              We're driven by a genuine passion for environmental conservation 
              and making Mumbai a better place to live.
            </p>
          </div>
        </div>
      </Card>

      {/* Call to action */}
      <Card className="about-cta-card">
        <h2 className="about-cta-title">Join Us Today</h2>
        <p className="about-cta-text">
          Ready to make a difference? Register for our next tree planting drive 
          and become part of the movement to green Mumbai.
        </p>
        <div className="about-cta-buttons">
          <Link to="/">
            <Button variant="success">View Upcoming Drives</Button>
          </Link>
          <Link to="/impact">
            <Button variant="secondary">See Our Impact</Button>
          </Link>
        </div>
      </Card>

      {/* Contact section */}
      <Card className="about-contact-card">
        <h2 className="about-section-title">Get in Touch</h2>
        <p className="about-text">
          Have questions or want to get involved? We'd love to hear from you!
        </p>
        <div className="contact-info">
          <p><strong>Email:</strong> info@mumbaitrees.org</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Location:</strong> <Link to="/location">Visit our nursery</Link></p>
        </div>
      </Card>
    </div>
  )
}

export default About
