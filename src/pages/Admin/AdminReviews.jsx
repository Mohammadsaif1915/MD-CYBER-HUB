/* src/pages/Admin/AdminReviews.jsx */
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { FaStar, FaTrash } from 'react-icons/fa';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_API_URL || '');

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

    const handleNewReview = (newRev) => {
      setReviews((prev) => [newRev, ...prev]);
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

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      await api.deleteReview(id);
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  const toggleApprove = (id) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, approved: !r.approved } : r))
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 style={{ fontFamily: 'Outfit', fontSize: '1.75rem', marginBottom: '1.5rem' }}>Manage Client Reviews</h2>

      <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                <th style={{ padding: '0.75rem 0' }}>Client</th>
                <th style={{ padding: '0.75rem 0' }}>Rating</th>
                <th style={{ padding: '0.75rem 0' }}>Review Text</th>
                <th style={{ padding: '0.75rem 0' }}>Source</th>
                <th style={{ padding: '0.75rem 0' }}>Status</th>
                <th style={{ padding: '0.75rem 0', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #222', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 600 }}>{item.name}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <div style={{ display: 'flex', gap: '2px', color: 'var(--color-primary)' }}>
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <FaStar key={i} size={12} />
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '1rem 0', maxWidth: '300px', fontSize: '0.85rem', color: 'var(--color-text-muted)', whiteSpace: 'normal' }}>
                    "{item.review}"
                  </td>
                  <td style={{ padding: '1rem 0' }}>{item.source}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      background: 'rgba(46, 196, 182, 0.15)',
                      color: 'var(--color-success)'
                    }}>
                      Published
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0', textAlign: 'right' }}>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={{ background: 'transparent', border: '1px solid var(--color-secondary)', color: 'var(--color-secondary)', padding: '0.35rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReviews;
