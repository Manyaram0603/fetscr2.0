import React from 'react';
import './footer.css';
import { FaYoutube, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => (
  <footer className="fetscr-footer">
    <div className="footer-main">
      <div className="footer-logo-desc">
        <div className="footer-logo-row">
          <img
            src={process.env.PUBLIC_URL + "/fetscrlogo.svg"}
            alt="FETSCR logo"
            className="footer-logo"
          />
          <span className="footer-logo-text">FETSCR</span>
        </div>
        <div className="footer-desc">
          No-code web scraping for clean, structured lead generation.
        </div>
      </div>

      {/* ✅ Keep original structure for desktop */}
      <div className="footer-contact">
        <div className="footer-title">Contact</div>
        <div>saiyantechnology@gmail.com</div>
        <div>+91 90199 66416</div>
      </div>

      <div className="footer-social">
        <div className="footer-title">Follow Us</div>
        <div className="footer-social-row">
          <a href="#" aria-label="YouTube" className="footer-social-icon"><FaYoutube /></a>
          <a href="#" aria-label="LinkedIn" className="footer-social-icon"><FaLinkedin /></a>
          <a href="#" aria-label="Instagram" className="footer-social-icon"><FaInstagram /></a>
        </div>
      </div>
    </div>

    <div className="footer-links-copyright">
      <div className="footer-links">
        <span className="footer-link">Terms & Service</span>
        <span className="footer-link">Privacy Policy</span>
      </div>
      <div className="footer-bottom">
        © 2025 FETSCR. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
