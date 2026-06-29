/* src/pages/FAQ/FAQ.jsx */
import React, { useState, useEffect } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import FAQAccordion from '../../components/FAQAccordion/FAQAccordion';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import Button from '../../components/Button/Button';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const FAQ = () => {
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFaqs = async () => {
      try {
        const data = await api.getFaqs();
        setFaqs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFaqs();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Got questions? We have answers. If you cannot find what you are looking for, contact our support team."
      />

      <section className="section-padding">
        <div className="container" style={{ maxWidth: '800px' }}>
          <SectionHeading
            title="General Queries"
            tagline="Knowledge Base"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
            {faqs.map((faq, index) => (
              <FAQAccordion
                key={index}
                question={faq.q}
                answer={faq.a}
                isOpenByDefault={index === 0} // Open first one by default
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem', background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2.5rem' }}>
            <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '0.75rem' }}>Still Have Questions?</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              We are online to clarify your eligibility requirements, charge details, or booking slots directly.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button onClick={() => navigate('/contact')} variant="primary">
                Send a Message
              </Button>
              <Button onClick={() => window.open('https://wa.me/919307290119', '_blank')} variant="glass">
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
