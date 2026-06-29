/* src/pages/Reviews/Reviews.jsx */
import React, { useState, useEffect } from 'react';
import PageBanner from '../../components/PageBanner/PageBanner';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import TestimonialCard from '../../components/TestimonialCard/TestimonialCard';
import Button from '../../components/Button/Button';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { api } from '../../services/api';
import { FaStar } from 'react-icons/fa';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL || '');

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Review Form state
  const [formData, setFormData] = useState({ name: '', rating: 5, review: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data = await api.getReviews();
        setReviews(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadReviews();

    const handleNewReview = (newRev) => {
      setReviews((prev) => {
        // Prevent duplicate if this user just submitted it
        if (prev.find(r => r.id === newRev.id)) return prev;
        return [newRev, ...prev];
      });
    };

    const handleReviewDeleted = (deletedId) => {
      setReviews((prev) => prev.filter(r => r.id !== deletedId));
    };

    socket.on('new_review', handleNewReview);
    socket.on('review_deleted', handleReviewDeleted);

    return () => {
      socket.off('new_review', handleNewReview);
      socket.off('review_deleted', handleReviewDeleted);
    };
  }, []);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitReview(formData);
      // Removed setReviews((prev) => [newReview, ...prev]) because socket 'new_review' handles it
      setSubmitSuccess(true);
      setFormData({ name: '', rating: 5, review: '' });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div>
      <PageBanner
        title="Client Reviews"
        subtitle="We take pride in providing fast and trustworthy solutions. See what our customers say about us."
      />

      <section className="section-padding">
        <div className="container">
          <div className="grid-responsive-2-1" style={{ alignItems: 'flex-start' }}>
            
            {/* Reviews List Column */}
            <div>
              <SectionHeading
                title="What Our Clients Say"
                tagline="Testimonials"
                align="left"
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {reviews.map((rev) => (
                  <TestimonialCard
                    key={rev.id}
                    name={rev.name}
                    review={rev.review}
                    rating={rev.rating}
                    source={rev.source}
                  />
                ))}
              </div>
            </div>

            {/* Submission Form Column */}
            <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2.5rem', position: 'sticky', top: '90px' }}>
              <h3 style={{ fontFamily: 'Outfit', fontSize: '1.5rem', marginBottom: '1.5rem' }}>Write a Review</h3>
              
              {submitSuccess ? (
                <div style={{ background: 'rgba(46, 196, 182, 0.1)', border: '1px solid var(--color-success)', color: 'var(--color-text-main)', borderRadius: '8px', padding: '1.5rem', textAlign: 'center' }}>
                  <p style={{ fontWeight: 600, color: 'var(--color-success)', marginBottom: '0.5rem' }}>Review Submitted!</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Thank you for sharing your feedback with MD Cyber Hub. Your review has been added to our board.</p>
                  <Button onClick={() => setSubmitSuccess(false)} variant="glass" style={{ marginTop: '1rem' }} fullWidth>
                    Write Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff' }}
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.5rem' }}>Rating *</label>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setFormData({ ...formData, rating: star })}
                          style={{ background: 'none', border: 'none', padding: 0, color: star <= formData.rating ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.25)', cursor: 'pointer', fontSize: '1.5rem' }}
                        >
                          <FaStar />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>Your Review *</label>
                    <textarea
                      required
                      rows="4"
                      value={formData.review}
                      onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: 'var(--color-bg-dark)', border: '1px solid var(--color-border)', color: '#fff', resize: 'vertical' }}
                      placeholder="Share your experience with our services..."
                    />
                  </div>

                  <Button type="submit" variant="primary" disabled={submitting} fullWidth>
                    {submitting ? 'Submitting...' : 'Submit Review'}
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

export default Reviews;
