import { FiLinkedin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <main className="home">

      {/* ── Hero Section ── */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm</p>
          {/* Replace with your full name */}
          <h1 className="hero-name">Francois<br />du Plessis</h1>
          {/* Replace with your own short bio */}
          <p className="hero-bio">
            A software development student passionate about building
            secure, clean, and meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <Link to="/projects" className="btn-primary">View My Work</Link>
            {/* Replace href with your LinkedIn URL */}
            <a
              href="https://www.linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FiLinkedin style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              LinkedIn
            </a>
          </div>
        </div>

        {/* ── Profile Photo Placeholder ── */}
        <div className="hero-image">
          <div className="img-placeholder profile-placeholder">
            📷 Your photo goes here
          </div>
        </div>
      </section>

      {/* ── Quick About Strip ── */}
      <section className="about-strip">
        <div className="strip-item">
          <span className="strip-number">3+</span>
          <span className="strip-label">Years Studying</span>
        </div>
        <div className="strip-divider" />
        <div className="strip-item">
          {/* Update this number as you add projects */}
          <span className="strip-number">10+</span>
          <span className="strip-label">Projects Built</span>
        </div>
        <div className="strip-divider" />
        <div className="strip-item">
          <span className="strip-number">∞</span>
          <span className="strip-label">Curiosity</span>
        </div>
      </section>

    </main>
  );
}
