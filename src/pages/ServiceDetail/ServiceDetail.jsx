/* src/pages/ServiceDetail/ServiceDetail.jsx */
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaClock, FaMoneyBillWave, FaUserCheck, FaArrowLeft, FaWhatsapp } from 'react-icons/fa';
import PageBanner from '../../components/PageBanner/PageBanner';
import FAQAccordion from '../../components/FAQAccordion/FAQAccordion';
import Button from '../../components/Button/Button';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { api } from '../../services/api';

const serviceCustomFields = {
  'pan-card': [
    { name: 'Aadhaar Number', label: 'Aadhaar Number *', type: 'text', placeholder: '12-digit Aadhaar Number', required: true },
    { name: 'Date of Birth', label: 'Date of Birth *', type: 'date', required: true },
    { name: 'Fathers Name', label: "Father's Name *", type: 'text', placeholder: 'As per Aadhaar Card', required: true },
  ],
  'aadhaar-correction': [
    { name: 'Aadhaar Number', label: 'Aadhaar Number *', type: 'text', placeholder: '12-digit Aadhaar Number', required: true },
    { name: 'Correction Type', label: 'Correction Type *', type: 'select', options: ['Mobile Number Update', 'Address Correction', 'DOB/Name correction', 'Biometric slot booking'], required: true },
  ],
  'passport-apply': [
    { name: 'Passport Scheme', label: 'Government Scheme *', type: 'select', options: ['Normal Scheme', 'Tatkaal Scheme'], required: true },
    { name: 'Date of Birth', label: 'Date of Birth *', type: 'date', required: true },
    { name: 'Place of Birth', label: 'Place of Birth *', type: 'text', placeholder: 'City / Village', required: true },
  ],
  'money-transfer': [
    { name: 'Bank Name', label: 'Bank Name *', type: 'text', placeholder: 'e.g. SBI, HDFC', required: true },
    { name: 'Account Number', label: 'Account Number *', type: 'text', placeholder: 'Recipient Account Number', required: true },
    { name: 'IFSC Code', label: 'IFSC Code *', type: 'text', placeholder: '11-character IFSC', required: true },
    { name: 'Transfer Amount', label: 'Transfer Amount (₹) *', type: 'number', placeholder: 'Enter Amount', required: true },
  ],
  'voter-card': [
    { name: 'Assembly Constituency', label: 'Assembly Constituency *', type: 'text', placeholder: 'Name of Constituency', required: true },
    { name: 'Date of Birth', label: 'Date of Birth *', type: 'date', required: true },
  ],
  'income-cert': [
    { name: 'Annual Family Income', label: 'Annual Family Income (₹) *', type: 'number', placeholder: 'Enter Family Income', required: true },
    { name: 'Income Source', label: 'Source of Income *', type: 'text', placeholder: 'e.g. Salary, Business, Agriculture', required: true },
  ]
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form submission state
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [customFields, setCustomFields] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const loadService = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await api.getServiceBySlug(slug);
        setService(data);
        // Pre-fill message
        setFormData((prev) => ({
          ...prev,
          message: `Hello MD Cyber Hub, I want to enquire about "${data.title}" service.`
        }));
        setCustomFields({}); // Reset custom fields
      } catch (err) {
        setError(err.message || 'Service not found');
      } finally {
        setLoading(false);
      }
    };
    loadService();
  }, [slug]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCustomFieldChange = (name, value) => {
    setCustomFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitEnquiry({
        ...formData,
        serviceId: service.id,
        serviceTitle: service.title,
        customFields: customFields
      });
      setSubmitSuccess(true);
      window.alert(`Thank You, ${formData.name}! Your enquiry has been submitted successfully.`);
      setFormData({ name: '', phone: '', email: '', message: '' });
      setCustomFields({});
    } catch (err) {
      console.error(err);
      window.alert('Failed to submit enquiry. Please check your connection or try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (error) {
    return (
      <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Outfit', fontSize: '2rem', marginBottom: '1.5rem' }}>Service Not Found</h2>
        <Button onClick={() => navigate('/services')} variant="primary" icon={<FaArrowLeft size={12} />}>
          Back to Services
        </Button>
      </div>
    );
  }

  // Pre-configured WhatsApp text
  const whatsappUrl = `https://wa.me/919307290119?text=${encodeURIComponent(
    `Hello MD Cyber Hub, I am looking to apply for: *${service.title}*. Please let me know what documents are required.`
  )}`;

  return (
    <div>
      <PageBanner
        title={service.title}
        subtitle={`Category: ${service.categoryName}`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Services', path: '/services' },
          { label: service.title, path: `/services/${service.slug}` }
        ]}
      />

      <section className="section-padding">
        <div className="container">
          <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginBottom: '2rem', color: 'var(--color-primary)', fontWeight: 600 }}>
            <FaArrowLeft size={12} /> Back to All Services
          </Link>

          <div className="grid-responsive-2-1" style={{ alignItems: 'flex-start' }}>
            
            {/* Left Column: Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              
              {/* About */}
              <div>
                <h2 style={{ fontFamily: 'Outfit', fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>About the Service</h2>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.7' }}>{service.longDesc}</p>
              </div>

              {/* Documents Required */}
              <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem' }}>
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.45rem', marginBottom: '1.25rem' }}>Documents Required</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {service.documentsRequired.map((doc, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', color: 'var(--color-text-main)', fontSize: '0.95rem' }}>
                      <FaCheckCircle color="var(--color-primary)" size={16} style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Processing */}
              <div>
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.45rem', marginBottom: '1.25rem', color: 'var(--color-primary)' }}>Our Processing Procedure</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {service.steps.map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-primary)', color: 'var(--color-bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.85rem', flexShrink: 0 }}>
                        {idx + 1}
                      </div>
                      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginTop: '2px' }}>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              {service.faq && service.faq.length > 0 && (
                <div>
                  <h3 style={{ fontFamily: 'Outfit', fontSize: '1.45rem', marginBottom: '1.25rem' }}>Frequently Asked Questions</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {service.faq.map((item, idx) => (
                      <FAQAccordion key={idx} question={item.q} answer={item.a} />
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Processing Info Card & Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'sticky', top: '90px' }}>
              
              {/* Quick Info Grid */}
              <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.35rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '0.75rem' }}>Quick Summary</h3>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <FaClock color="var(--color-primary)" size={20} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Estimated Processing Time</span>
                    <strong style={{ fontSize: '0.95rem' }}>{service.processingTime}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <FaMoneyBillWave color="var(--color-primary)" size={20} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Fee Structure</span>
                    <strong style={{ fontSize: '0.95rem' }}>{service.fee}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <FaUserCheck color="var(--color-primary)" size={20} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>Eligibility</span>
                    <strong style={{ fontSize: '0.95rem' }}>{service.eligibility}</strong>
                  </div>
                </div>

                <hr style={{ borderColor: 'var(--color-border)' }} />

                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" icon={<FaWhatsapp size={16} />} fullWidth>
                    Apply via WhatsApp
                  </Button>
                </a>
              </div>

              {/* Booking Enquiry Form */}
              <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem' }}>
                <h3 style={{ fontFamily: 'Outfit', fontSize: '1.35rem', marginBottom: '1.25rem' }}>Enquire About Service</h3>
                
                {submitSuccess ? (
                  <div style={{ background: 'rgba(46, 196, 182, 0.1)', border: '1px solid var(--color-success)', color: 'var(--color-text-main)', borderRadius: '8px', padding: '1rem', textAlign: 'center' }}>
                    <p style={{ fontWeight: 600, color: 'var(--color-success)', marginBottom: '0.5rem' }}>Thank You!</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>We have received your request and will call you back shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Full Name *</label>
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
                      <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Phone Number *</label>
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
                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Email Address (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                        placeholder="john@example.com"
                      />
                    </div>

                    {/* Dynamic Service Specific Fields */}
                    {serviceCustomFields[service.id] && serviceCustomFields[service.id].map((field) => (
                      <div key={field.name}>
                        <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>{field.label}</label>
                        {field.type === 'select' ? (
                          <select
                            required={field.required}
                            value={customFields[field.name] || ''}
                            onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff', outline: 'none' }}
                          >
                            <option value="">Select option...</option>
                            {field.options.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            required={field.required}
                            placeholder={field.placeholder || ''}
                            value={customFields[field.name] || ''}
                            onChange={(e) => handleCustomFieldChange(field.name, e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                          />
                        )}
                      </div>
                    ))}

                    <div>
                      <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Notes / Enquiries *</label>
                      <textarea
                        name="message"
                        required
                        rows="3"
                        value={formData.message}
                        onChange={handleInputChange}
                        style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff', resize: 'vertical' }}
                      />
                    </div>
                    <Button type="submit" variant="secondary" disabled={submitting} fullWidth>
                      {submitting ? 'Submitting...' : 'Submit Callback Request'}
                    </Button>
                  </form>
                )}
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
