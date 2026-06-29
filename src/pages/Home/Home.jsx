/* src/pages/Home/Home.jsx */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logoSvg from './logo.svg';
import { motion } from 'framer-motion';
import { FaArrowRight, FaAward, FaFileAlt, FaCheckCircle, FaRocket, FaWhatsapp, FaShieldAlt, FaHeadset } from 'react-icons/fa';
import { api } from '../../services/api';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import Button from '../../components/Button/Button';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import styles from './Home.module.css';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL || '');

const Home = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [featuredServices, setFeaturedServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [cats, servs] = await Promise.all([
          api.getCategories(),
          api.getServices(),
        ]);
        setCategories(cats);
        setFeaturedServices(servs.slice(0, 3));
      } catch (err) {
        console.error('Failed to load home data', err);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();

    return () => {};
  }, []);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>

            <motion.div
              className={styles.heroContent}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.heroBadge}>
                <FaAward /> Goverment Service Partner
              </div>
              <h1 className={styles.heroTitle}>
                MD CYBER <span className="text-gradient">HUB</span>
              </h1>
              <h2 className={`${styles.heroTitle} ${styles.heroHighlight}`} style={{ fontSize: '2rem', marginTop: '-10px' }}>
                All Online Services – Fast, Easy & Reliable
              </h2>
              <p className={styles.heroDesc}>
                Avoid long lines and complicated paperwork. Get your Aadhaar updates, PAN card applications, official state certificates, and travel bookings processed instantly by certified experts.
              </p>
              <div className={styles.heroButtons}>
                <Button onClick={() => navigate('/services')} variant="primary" icon={<FaArrowRight size={12} />}>
                  Explore Services
                </Button>
                <Button onClick={() => navigate('/contact')} variant="glass">
                  Contact Us
                </Button>
              </div>
            </motion.div>

            <motion.div
              className={styles.heroVisual}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className={styles.heroDashboard}>

                {/* Header bar */}
                <div className={styles.dashHeader}>
                  <div className={styles.dashDots}>
                    <span style={{ background: '#ff5f57' }} />
                    <span style={{ background: '#febc2e' }} />
                    <span style={{ background: '#28c840' }} />
                  </div>
                  <span className={styles.dashTitle}>MD Cyber Hub — Live Services</span>
                </div>

                {/* Service rows */}
                {[
                  { icon: '🪪', label: 'Aadhaar Update', status: 'Ready', color: '#28c840' },
                  { icon: '🪙', label: 'PAN Card Apply', status: 'Ready', color: '#28c840' },
                  { icon: '✈️', label: 'Passport Services', status: 'Processing', color: '#febc2e' },
                  { icon: '🚂', label: 'Train / Bus Ticket', status: 'Ready', color: '#28c840' },
                  { icon: '📄', label: 'Income Certificate', status: 'Ready', color: '#28c840' },
                  { icon: '💸', label: 'Money Transfer', status: 'Ready', color: '#28c840' },
                ].map((svc, i) => (
                  <motion.div
                    key={svc.label}
                    className={styles.dashRow}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                  >
                    <span className={styles.dashIcon}>{svc.icon}</span>
                    <span className={styles.dashLabel}>{svc.label}</span>
                    <span className={styles.dashBadge} style={{ color: svc.color, borderColor: svc.color + '44', background: svc.color + '18' }}>
                      <span className={styles.dashDot} style={{ background: svc.color }} />
                      {svc.status}
                    </span>
                  </motion.div>
                ))}

                {/* Floating bottom badge */}
                <motion.div
                  className={styles.dashSuccessBadge}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span style={{ fontSize: '1.1rem' }}>✅</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: '#fff' }}>Application Complete!</div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>PAN Card — Just now</div>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statNum}>1,000+</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>50+</span>
              <span className={styles.statLabel}>Online Services</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>99.9%</span>
              <span className={styles.statLabel}>Success Rate</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNum}>2+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES SECTION */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            title="Service Categories"
            subtitle="We support a comprehensive list of digital and government applications"
            tagline="What We Do"
          />
          <div className={styles.cardGrid}>
            {categories.map((cat) => (
              <CategoryCard
                key={cat.id}
                title={cat.title}
                description={cat.description}
                icon={cat.icon}
                serviceCount={cat.serviceCount}
                onClick={() => navigate(`/services?category=${cat.id}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED SERVICES SECTION */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-card-dark)' }}>
        <div className="container">
          <SectionHeading
            title="Popular Services"
            subtitle="Most requested official applications handled instantly by our staff"
            tagline="Fast Track"
          />
          <div className={styles.serviceGrid}>
            {featuredServices.map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.shortDesc}
                category={service.categoryName}
                slug={service.slug}
                price={service.price}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Button onClick={() => navigate('/services')} variant="outline" icon={<FaArrowRight size={12} />}>
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className={`section-padding ${styles.howItWorks}`}>
        <div className="container">
          <SectionHeading
            title="How It Works"
            subtitle="Getting your documents processed is quick, easy, and 100% online"
            tagline="Simple Process"
          />
          <div className={styles.stepsGrid}>
            {[
              { step: '01', icon: <FaWhatsapp />, color: '#25D366', title: 'Contact Us', desc: 'WhatsApp or call us with your requirement. Our team responds within minutes during business hours.' },
              { step: '02', icon: <FaFileAlt />, color: 'var(--color-primary)', title: 'Submit Documents', desc: 'Share your documents digitally. We handle Aadhaar, PAN, certificates, tickets and more.' },
              { step: '03', icon: <FaShieldAlt />, color: '#6C63FF', title: 'We Process', desc: 'Our certified experts process your application through official government portals — fast and secure.' },
              { step: '04', icon: <FaCheckCircle />, color: 'var(--color-success)', title: 'Get it Done', desc: 'Receive your completed document digitally. No queue, no travel, no paperwork hassle.' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className={styles.stepCard}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <div className={styles.stepNum} style={{ color: item.color }}>{item.step}</div>
                <div className={styles.stepIcon} style={{ background: item.color + '18', color: item.color, border: `1px solid ${item.color}33` }}>
                  {item.icon}
                </div>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
                {i < 3 && <div className={styles.stepArrow}>→</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, rgba(255, 208, 0, 0.05) 0%, rgba(214, 40, 40, 0.03) 100%)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
          <h2 className="text-gradient" style={{ fontFamily: 'Outfit', fontSize: '2.5rem', fontWeight: 800 }}>Need Urgent Digital Assistance?</h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', fontSize: '1.1rem' }}>
            Whether it is checking document eligibility, booking railway berths, or submitting quick job registration forms, we are online. Contact us directly.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button onClick={() => window.open('https://wa.me/919307290119', '_blank')} variant="primary" icon={<FaArrowRight size={12} />}>
              WhatsApp Document Review
            </Button>
            <Button onClick={() => navigate('/contact')} variant="outline">
              Get Call Back
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
