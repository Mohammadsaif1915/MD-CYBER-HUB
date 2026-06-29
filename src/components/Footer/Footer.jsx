/* src/components/Footer/Footer.jsx */
import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>

          {/* Column 1: Info & Socials */}
          <div className={styles.col}>
            <span className={styles.logoText}>
              MD CYBER<span className={styles.logoHighlight}>HUB</span>
            </span>
            <p className={styles.desc}>
              All Online Services – Fast, Easy & Reliable. We provide passport, Aadhaar, PAN card, travel bookings, and a range of online government services.
            </p>
            <div className={styles.socials}>
              <a href="https://facebook.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://twitter.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <FaTwitter size={16} />
              </a>
              <a href="https://instagram.com" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={16} />
              </a>
              <a href="https://wa.me/919307290119" className={styles.socialIcon} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.col}>
            <h4 className={styles.heading}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li className={styles.linkItem}><Link to="/">Home</Link></li>
              <li className={styles.linkItem}><Link to="/services">Services</Link></li>
              <li className={styles.linkItem}><Link to="/about">About Us</Link></li>
              <li className={styles.linkItem}><Link to="/reviews">Reviews</Link></li>
              <li className={styles.linkItem}><Link to="/faq">FAQs</Link></li>
              <li className={styles.linkItem}><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Business Hours */}
          <div className={styles.col}>
            <h4 className={styles.heading}>Business Hours</h4>
            <div className={styles.hours}>
              <div className={styles.hoursRow}>
                <span>Monday - Friday</span>
                <span>9 AM - 8 PM</span>
              </div>
              <div className={styles.hoursRow}>
                <span>Saturday</span>
                <span>9 AM - 6 PM</span>
              </div>
              <div className={styles.hoursRow}>
                <span>Sunday</span>
                <span style={{ color: 'var(--color-secondary)' }}>Closed</span>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div className={styles.col}>
            <h4 className={styles.heading}>Contact Info</h4>
            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <FaPhoneAlt className={styles.infoIcon} size={14} />
                <span>+91 9307290119</span>
              </div>
              <div className={styles.infoItem}>
                <FaEnvelope className={styles.infoIcon} size={14} />
                <span>info.mdcyberhub@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p>&copy; {currentYear} MD Cyber Hub. All Rights Reserved.</p>
          <ul className={styles.legalLinks}>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/refund-policy">Refund Policy</Link></li>
            <li><Link to="/terms-conditions">Terms & Conditions</Link></li>
            <li><Link to="/disclaimer">Disclaimer</Link></li>
            <li className={styles.staffSignInItem}>
              <Link to="/admin" className={styles.staffSignInLink}>Staff Sign In</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
