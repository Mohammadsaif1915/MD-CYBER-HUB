/* src/pages/About/About.jsx */
import React from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaBolt, FaCheckCircle, FaUserShield } from 'react-icons/fa';

const About = () => {
  const navigate = useNavigate();

  const values = [
    { title: '100% Secure & Trustworthy', desc: 'We handle your sensitive identity papers (Aadhaar, PAN, certificates) with maximum confidentiality and compliance.', icon: FaUserShield },
    { title: 'Fast Execution', desc: 'No delayed filings. Our staff registers your detail submissions immediately onto government and transit systems.', icon: FaBolt },
    { title: 'Expert Verification', desc: 'We pre-check documents and photos to prevent official rejection or cancellation of your application forms.', icon: FaShieldAlt }
  ];

  return (
    <div>
      <PageBanner
        title="About MD Cyber Hub"
        subtitle="Empowering individuals and businesses with fast, secure, and reliable digital and government services."
      />

      <section className="section-padding">
        <div className="container">
          <div className="grid-responsive-2col" style={{ alignItems: 'center' }}>
            <div>
              <SectionHeading
                title="Your Trusted Digital Partner"
                tagline="Who We Are"
                align="left"
              />
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                MD Cyber Hub was established with a singular vision: to make essential digital and government registration services accessible to everyone. Navigating complex state and central government portals, checking document criteria, and filing registrations can be overwhelming. That is where we step in.
              </p>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: '1.7' }}>
                We provide a comprehensive range of solutions, including Aadhaar card modifications, fresh PAN applications, domestic cash transfers, ITR tax assistance, state caste/income certifications, and authorized train/bus ticketing.
              </p>
              <Button onClick={() => navigate('/services')} variant="primary">
                Explore Our Services
              </Button>
            </div>
            
            <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', color: 'var(--color-primary)' }}>Our Mission & Goal</h3>
              <p style={{ lineHeight: '1.6', color: 'var(--color-text-main)' }}>
                "To bridge the gap between people and digital systems, ensuring that every citizen gets their identity profiles, legal certificates, and travel tickets registered easily and securely without complications."
              </p>
              <hr style={{ borderColor: 'var(--color-border)' }} />
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <span style={{ fontSize: '2.5rem', color: 'var(--color-primary)', fontWeight: 800 }}>5+</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Years of servicing Kolkata and surrounding areas in West Bengal.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-card-dark)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <SectionHeading
            title="Our Core Values"
            subtitle="The principles that guide our day-to-day services and interactions"
            tagline="Guiding Beliefs"
          />
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem', marginTop: '2rem' }}>
            {values.map((val, index) => {
              const Icon = val.icon;
              return (
                <div key={index} style={{ background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem', textAlign: 'center', transition: 'var(--transition-normal)' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255, 208, 0, 0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontFamily: 'Outfit', fontSize: '1.2rem', marginBottom: '0.75rem' }}>{val.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
