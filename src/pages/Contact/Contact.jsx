/* src/pages/Contact/Contact.jsx */
import React, { useState } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { api } from '../../services/api';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitEnquiry(formData);
      setSubmitSuccess(true);
      window.alert('Message Dispatched! Your enquiry details have been logged.');
      setFormData({ name: '', phone: '', email: '', subject: 'General Enquiry', message: '' });
    } catch (err) {
      console.error(err);
      window.alert('Failed to send message. Please ensure the backend server is running and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        title="Contact Us"
        subtitle="Get in touch with us for quick inquiries or walk in directly to our cyber cafe center."
      />

      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: '3.5rem', alignItems: 'flex-start' }}>

            {/* Contact Details Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <SectionHeading
                title="Direct Support"
                tagline="Get In Touch"
                align="left"
              />

              <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 208, 0, 0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaPhoneAlt size={16} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Call Support</span>
                    <strong style={{ fontSize: '1rem', color: 'var(--color-text-main)' }}>+91 93072 90119</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 208, 0, 0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaWhatsapp size={18} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>WhatsApp Chat</span>
                    <strong style={{ fontSize: '1rem', color: 'var(--color-text-main)' }}>+91 93072 90119</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 208, 0, 0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Email Support</span>
                    <strong style={{ fontSize: '1.0rem', color: 'var(--color-text-main)' }}>info.mdcyberhub@gmail.com</strong>
                  </div>
                </div>



                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255, 208, 0, 0.08)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FaClock size={16} />
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Timings</span>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--color-text-main)', lineHeight: '1.4' }}>
                      Mon - Fri: 9:00 AM - 8:00 PM <br /> Sat: 9:00 AM - 6:00 PM
                    </strong>
                  </div>
                </div>
              </div>

            </div>

            {/* Message Form Column */}
            <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2.5rem' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.65rem', marginBottom: '1.5rem' }}>Send Us a Message</h3>

              {submitSuccess ? (
                <div style={{ background: 'rgba(46, 196, 182, 0.1)', border: '1px solid var(--color-success)', color: 'var(--color-text-main)', borderRadius: '8px', padding: '2rem', textAlign: 'center' }}>
                  <p style={{ fontWeight: 700, color: 'var(--color-success)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Dispatched!</p>
                  <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
                    Your enquiry details have been logged. We will verify and get back to your mobile/email shortly.
                  </p>
                  <Button onClick={() => setSubmitSuccess(false)} variant="glass" style={{ marginTop: '1.5rem' }}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff', outline: 'none', cursor: 'pointer' }}
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="PAN / Aadhaar Update">PAN / Aadhaar Update</option>
                      <option value="Passport Appointment">Passport Appointment</option>
                      <option value="Certificates Application">Certificates Application</option>
                      <option value="Travel / Rail Bookings">Travel / Rail Bookings</option>
                      <option value="Other Business">Other Business</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Message Comments *</label>
                    <textarea
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff', resize: 'vertical' }}
                      placeholder="Describe what help or application support you need..."
                    />
                  </div>

                  <Button type="submit" variant="secondary" disabled={submitting}>
                    {submitting ? 'Submitting...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
