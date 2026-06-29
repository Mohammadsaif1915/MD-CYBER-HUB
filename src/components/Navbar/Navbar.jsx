/* src/components/Navbar/Navbar.jsx */
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhoneAlt, FaWhatsapp, FaUserShield } from 'react-icons/fa';

import Button from '../Button/Button';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className="container">
          <div className={styles.navContainer}>
            {/* Logo */}
            <Link to="/" className={styles.logoLink}>
              <span className={styles.logoText}>
                MD CYBER<span className={styles.logoHighlight}>HUB</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className={styles.navMenu}>
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.activeLink : ''}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className={styles.rightActions}>
              <Button
                onClick={() => window.open('tel:+919307290119', '_self')}
                variant="outline"
                icon={<FaPhoneAlt size={12} />}
              >
                Call Now
              </Button>
              <Button
                onClick={() => window.open('https://wa.me/919307290119', '_blank')}
                variant="primary"
                icon={<FaWhatsapp size={14} />}
              >
                WhatsApp
              </Button>
              {/* Staff Sign In — premium pill button */}
              <button
                onClick={() => navigate('/admin')}
                title="Staff Sign In"
                className={styles.signInBtn}
                aria-label="Staff Sign In"
              >
                <FaUserShield size={13} />
                <span>Staff Login</span>
              </button>
            </div>

            {/* Mobile Toggle Hamburger */}
            <button
              className={styles.mobileToggle}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className={styles.drawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <nav className={styles.drawerMenu}>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `${styles.drawerLink} ${isActive ? styles.drawerLinkActive : ''}`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}

                <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Button
                    onClick={() => window.open('tel:+919307290119', '_self')}
                    variant="outline"
                    icon={<FaPhoneAlt size={12} />}
                    fullWidth
                  >
                    Call Now
                  </Button>
                  <Button
                    onClick={() => window.open('https://wa.me/919307290119', '_blank')}
                    variant="primary"
                    icon={<FaWhatsapp size={14} />}
                    fullWidth
                  >
                    WhatsApp Chat
                  </Button>
                  <button
                    onClick={() => navigate('/admin')}
                    className={styles.signInBtnMobile}
                  >
                    <FaUserShield size={14} /> Staff Sign In
                  </button>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
