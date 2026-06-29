/* src/pages/Admin/AdminEnquiries.jsx */
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { io } from 'socket.io-client';

const AdminEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    const loadEnquiries = async () => {
      try {
        const data = await api.getEnquiries();
        setEnquiries(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEnquiries();

    // Socket.IO real-time updates
    const socket = io(import.meta.env.VITE_API_URL || '');

    socket.on('new_enquiry', (newEnquiry) => {
      setEnquiries((prev) => {
        // Prevent duplicates
        if (prev.find((e) => e.id === newEnquiry.id)) return prev;
        return [newEnquiry, ...prev];
      });
      showToast('🔔 New enquiry received!');
    });

    socket.on('enquiry_updated', (updatedEnquiry) => {
      setEnquiries((prev) =>
        prev.map((enq) => (enq.id === updatedEnquiry.id ? updatedEnquiry : enq))
      );
    });

    socket.on('enquiry_deleted', (deletedId) => {
      setEnquiries((prev) => prev.filter((enq) => enq.id !== deletedId));
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    // Optimistic update
    setEnquiries((prev) =>
      prev.map((enq) => enq.id === id ? { ...enq, status: newStatus } : enq)
    );
    try {
      await api.updateEnquiryStatus(id, newStatus);
      showToast(newStatus === 'completed' ? '✅ Marked as completed!' : '🔄 Marked as pending.');
    } catch (err) {
      console.error('Failed to update status', err);
      // Revert on error
      setEnquiries((prev) =>
        prev.map((enq) => enq.id === id ? { ...enq, status: currentStatus } : enq)
      );
      showToast('❌ Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    setEnquiries((prev) => prev.filter((enq) => enq.id !== id));
    try {
      await api.deleteEnquiry(id);
      showToast('🗑️ Enquiry deleted.');
    } catch (err) {
      console.error('Failed to delete enquiry', err);
      showToast('❌ Failed to delete enquiry.');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: '1.5rem', right: '1.5rem', zIndex: 3000, background: '#161620', border: '1px solid rgba(255,208,0,0.3)', color: '#fff', borderRadius: '10px', padding: '0.85rem 1.25rem', fontSize: '0.88rem', boxShadow: '0 8px 32px rgba(0,0,0,0.4)', fontFamily: 'inherit' }}>
          {toast}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontFamily: 'Outfit', fontSize: '1.75rem', margin: 0 }}>Client Enquiries</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>{enquiries.length} total · {enquiries.filter(e => e.status === 'pending').length} pending</p>
        </div>
      </div>

      <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem' }}>
        {enquiries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem' }}>
            No enquiries yet.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Client Info</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Requested Service</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Message Details</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Date</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                  <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #222', fontSize: '0.9rem' }}>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.phone}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.email}</div>
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>{item.service}</td>
                    <td style={{ padding: '1rem 0.5rem', maxWidth: '300px', whiteSpace: 'normal', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      <div style={{ marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>{item.message}</div>
                      {item.custom_fields && Object.keys(item.custom_fields).length > 0 && (
                        <div style={{ background: 'rgba(255, 208, 0, 0.05)', border: '1px solid rgba(255, 208, 0, 0.15)', borderRadius: '6px', padding: '0.5rem', marginTop: '0.5rem' }}>
                          <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Service Requirements:</span>
                          {Object.entries(item.custom_fields).map(([key, value]) => (
                            <div key={key} style={{ fontSize: '0.78rem', color: 'var(--color-text-main)' }}>
                              <strong style={{ color: 'var(--color-text-muted)' }}>{key}:</strong> {value}
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>{item.date}</td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span style={{
                        padding: '0.25rem 0.6rem',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        background: item.status === 'pending' ? 'rgba(214, 40, 40, 0.15)' : 'rgba(46, 196, 182, 0.15)',
                        color: item.status === 'pending' ? 'var(--color-secondary)' : 'var(--color-success)'
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        onClick={() => toggleStatus(item.id, item.status)}
                        style={{ background: 'transparent', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', padding: '0.35rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', marginRight: '0.4rem' }}
                      >
                        Mark as {item.status === 'pending' ? 'Completed' : 'Pending'}
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        style={{ background: 'transparent', border: '1px solid rgba(214,40,40,0.4)', color: '#ff6b6b', padding: '0.35rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEnquiries;
