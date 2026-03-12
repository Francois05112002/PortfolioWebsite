import { FiLinkedin, FiGithub } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} Louis Francois Fourie — Built with React
      </p>
      <div className="footer-icons">
        
          href="https://www.linkedin.com/in/your-profile"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
          aria-label="LinkedIn"
        <a>
          <FiLinkedin />
        </a>
        <a>
          href="https://github.com/Francois05112002"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-icon"
          aria-label="GitHub"
        
          <FiGithub />
        </a>
      </div>
    </footer>
  );
}