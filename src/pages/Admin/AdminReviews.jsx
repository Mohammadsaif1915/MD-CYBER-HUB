/* src/pages/Admin/AdminReviews.jsx */
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { FaStar, FaTrash } from 'react-icons/fa';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL || '');

const StarRow = ({ rating }) => (
  <div style={{ display: 'flex', gap: '2px', color: 'var(--color-primary)' }}>
    {Array.from({ length: rating }).map((_, i) => <FaStar key={i} size={12} />)}
  </div>
);

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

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

    const handleNewReview = (newRev) => setReviews((prev) => [newRev, ...prev]);
    const handleReviewDeleted = (deletedId) => setReviews((prev) => prev.filter(r => r.id !== deletedId));

    socket.on('new_review', handleNewReview);
    socket.on('review_deleted', handleReviewDeleted);

    return () => {
      socket.off('new_review', handleNewReview);
      socket.off('review_deleted', handleReviewDeleted);
    };
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await api.deleteReview(id);
    } catch {
      alert('Failed to delete review');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', marginBottom: '1.5rem' }}>
        Manage Client Reviews
      </h2>

      {reviews.length === 0 ? (
        <div style={{
          background: 'var(--color-card-dark)', border: '1px solid var(--color-border)',
          borderRadius: '12px', padding: '3rem', textAlign: 'center',
          color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem',
        }}>
          No reviews yet.
        </div>
      ) : (
        <>
          {/* ── Desktop Table ── */}
          <div
            className="reviews-table-wrap"
            style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem' }}
          >
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '680px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Client</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Rating</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Review Text</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Source</th>
                    <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                    <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reviews.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #222', fontSize: '0.88rem' }}>
                      <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{item.name}</td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        <StarRow rating={item.rating} />
                      </td>
                      <td style={{ padding: '1rem 0.5rem', maxWidth: '280px', fontSize: '0.83rem', color: 'var(--color-text-muted)', whiteSpace: 'normal' }}>
                        "{item.review}"
                      </td>
                      <td style={{ padding: '1rem 0.5rem', fontSize: '0.83rem' }}>{item.source}</td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                        <span style={{ padding: '0.22rem 0.55rem', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', background: 'rgba(46,196,182,0.15)', color: 'var(--color-success)' }}>
                          Published
                        </span>
                      </td>
                      <td style={{ padding: '1rem 0.5rem', textAlign: 'right' }}>
                        <button
                          onClick={() => handleDelete(item.id)}
                          style={{ background: 'transparent', border: '1px solid var(--color-secondary)', color: 'var(--color-secondary)', padding: '0.32rem 0.7rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'inherit' }}
                        >
                          <FaTrash size={11} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Mobile Card List ── */}
          <div className="reviews-card-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {reviews.map((item) => (
              <div key={`mob-${item.id}`} style={{
                background: 'var(--color-card-dark)', border: '1px solid var(--color-border)',
                borderRadius: '12px', padding: '1rem',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.6rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>{item.source}</div>
                  </div>
                  <StarRow rating={item.rating} />
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: '0 0 0.75rem' }}>
                  "{item.review}"
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ padding: '0.22rem 0.55rem', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', background: 'rgba(46,196,182,0.15)', color: 'var(--color-success)' }}>
                    Published
                  </span>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ background: 'transparent', border: '1px solid rgba(214,40,40,0.4)', color: '#ff6b6b', padding: '0.35rem 0.75rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'inherit' }}
                  >
                    <FaTrash size={11} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <style>{`
        @media (min-width: 641px) { .reviews-card-list { display: none !important; } }
        @media (max-width: 640px) { .reviews-table-wrap { display: none !important; } .reviews-card-list { display: flex !important; } }
      `}</style>
    </div>
  );
};

export default AdminReviews;
