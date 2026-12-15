import { Link } from "react-router-dom";
import FlowerIcon from "./FlowerIcon";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link to="/" className="footer-logo flower-hover">
              <FlowerIcon size={44} />
              <span>Dermato</span>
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
            <p className="footer-contact">
              <i className="ri-map-pin-line" aria-hidden="true"></i>
              <span>123 Medical Plaza, Suite 200, New York, NY 10001</span>
            </p>
            <a href="tel:+15551234567" className="footer-contact">
              <i className="ri-phone-line" aria-hidden="true"></i>
              <span>+1 (555) 123-4567</span>
            </a>
            <a href="mailto:hello@dermato.com" className="footer-contact">
              <i className="ri-mail-line" aria-hidden="true"></i>
              <span>hello@dermato.com</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Dermato. All rights reserved.</p>
          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="ri-facebook-fill" aria-hidden="true"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="ri-instagram-line" aria-hidden="true"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="ri-linkedin-fill" aria-hidden="true"></i>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <i className="ri-youtube-fill" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        Dermato
      </div>
    </footer>
  );
};

export default Footer;
