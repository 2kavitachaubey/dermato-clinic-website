import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="footer-logo">
              Dermato
            </Link>
            <p>
              Professional dermatology care focused on results, safety, and
              personalized treatment solutions.
            </p>
            <div className="footer-badges">
              <span>FDA Approved</span>
              <span>Board Certified</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <Link to="/appointment">Appointment</Link>
            <Link to="/blogs">Blogs</Link>
            <Link to="/404">404 Page</Link>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>123 Medical Plaza, Suite 200, New York, NY 10001</p>
            <a href="tel:+15551234567">
              <i className="ri-phone-line"></i> +1 (555) 123-4567
            </a>
            <a href="mailto:hello@dermato.com">✉ hello@dermato.com</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Dermato. All rights reserved.</p>
          <div className="footer-social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <i className="ri-facebook-fill"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <i className="ri-instagram-line"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <i className="ri-linkedin-fill"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <i className="ri-youtube-fill"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
