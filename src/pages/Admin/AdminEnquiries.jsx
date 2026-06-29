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

    const socket = io(import.meta.env.VITE_API_URL || '');

    socket.on('new_enquiry', (newEnquiry) => {
      setEnquiries((prev) => {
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

    return () => { socket.disconnect(); };
  }, []);

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    setEnquiries((prev) =>
      prev.map((enq) => enq.id === id ? { ...enq, status: newStatus } : enq)
    );
    try {
      await api.updateEnquiryStatus(id, newStatus);
      showToast(newStatus === 'completed' ? '✅ Marked as completed!' : '🔄 Marked as pending.');
    } catch (err) {
      console.error('Failed to update status', err);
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

  const statusBadgeStyle = (status) => ({
    padding: '0.22rem 0.55rem',
    borderRadius: '4px',
    fontSize: '0.72rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    background: status === 'pending' ? 'rgba(214, 40, 40, 0.15)' : 'rgba(46, 196, 182, 0.15)',
    color: status === 'pending' ? 'var(--color-secondary)' : 'var(--color-success)',
  });

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: '1.5rem', right: '1rem', zIndex: 3000,
          background: '#161620', border: '1px solid rgba(255,208,0,0.3)',
          color: '#fff', borderRadius: '10px', padding: '0.85rem 1.25rem',
          fontSize: '0.88rem', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          fontFamily: 'inherit', maxWidth: 'calc(100vw - 2rem)',
        }}>
          {toast}
        </div>
      )}

      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', margin: 0 }}>Client Enquiries</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
            {enquiries.length} total · {enquiries.filter(e => e.status === 'pending').length} pending
          </p>
        </div>
      </div>

      {/* ── Desktop Table (hidden on mobile via overflow scroll) ── */}
      <div style={{ display: 'none' }} className="admin-desktop-table">
        {/* kept for reference — mobile uses card list below */}
      </div>

      {enquiries.length === 0 ? (
        <div style={{
          background: 'var(--color-card-dark)', border: '1px solid var(--color-border)',
          borderRadius: '12px', padding: '3rem', textAlign: 'center',
          color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem',
        }}>
          No enquiries yet.
        </div>
      ) : (
        <>
          {/* ── Desktop / Tablet: scrollable table ── */}
          <div style={{
            background: 'var(--color-card-dark)', border: '1px solid var(--color-border)',
            borderRadius: '12px', padding: '1.5rem', overflowX: 'auto',
            display: 'block',
          }} className="enquiry-table-wrap">
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '780px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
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
                  <tr key={item.id} style={{ borderBottom: '1px solid #222', fontSize: '0.88rem' }}>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.phone}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{item.email}</div>
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>{item.service || item.serviceTitle || item.subject || '—'}</td>
                    <td style={{ padding: '1rem 0.5rem', maxWidth: '260px', whiteSpace: 'normal', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      <div style={{ marginBottom: '0.4rem', color: 'var(--color-text-main)' }}>{item.message}</div>
                      {item.custom_fields && Object.keys(item.custom_fields).length > 0 && (
                        <div style={{ background: 'rgba(255,208,0,0.05)', border: '1px solid rgba(255,208,0,0.15)', borderRadius: '6px', padding: '0.4rem 0.5rem' }}>
                          {Object.entries(item.custom_fields).map(([key, value]) => (
                            <div key={key} style={{ fontSize: '0.76rem' }}>
                              <strong style={{ color: 'var(--color-text-muted)' }}>{key}:</strong> {value}
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem 0.5rem', whiteSpace: 'nowrap' }}>{item.date}</td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span style={statusBadgeStyle(item.status)}>{item.status}</span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <button
                        onClick={() => toggleStatus(item.id, item.status)}
                        style={{ background: 'transparent', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', padding: '0.3rem 0.65rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.78rem', marginRight: '0.4rem', fontFamily: 'inherit' }}
                      >
                        {item.status === 'pending' ? '✓ Done' : '↺ Pending'}
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        style={{ background: 'transparent', border: '1px solid rgba(214,40,40,0.4)', color: '#ff6b6b', padding: '0.3rem 0.65rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.78rem', fontFamily: 'inherit' }}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ── Mobile: Card List ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }} className="enquiry-card-list">
            {enquiries.map((item) => (
              <div key={`mob-${item.id}`} style={{
                background: 'var(--color-card-dark)',
                border: '1px solid var(--color-border)',
                borderRadius: '12px', padding: '1rem',
              }}>
                {/* Top row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{item.phone}</div>
                    {item.email && <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{item.email}</div>}
                  </div>
                  <span style={statusBadgeStyle(item.status)}>{item.status}</span>
                </div>

                {/* Service + date */}
                <div style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Service: </span>
                  <strong style={{ color: 'var(--color-primary)' }}>{item.service || item.serviceTitle || item.subject || '—'}</strong>
                  <span style={{ color: 'rgba(255,255,255,0.3)', marginLeft: '0.75rem', fontSize: '0.76rem' }}>{item.date}</span>
                </div>

                {/* Message */}
                {item.message && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                    {item.message}
                  </div>
                )}

                {/* Custom fields */}
                {item.custom_fields && Object.keys(item.custom_fields).length > 0 && (
                  <div style={{ background: 'rgba(255,208,0,0.05)', border: '1px solid rgba(255,208,0,0.15)', borderRadius: '6px', padding: '0.5rem 0.6rem', marginBottom: '0.75rem' }}>
                    {Object.entries(item.custom_fields).map(([key, value]) => (
                      <div key={key} style={{ fontSize: '0.78rem' }}>
                        <strong style={{ color: 'var(--color-text-muted)' }}>{key}:</strong> {value}
                      </div>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <button
                    onClick={() => toggleStatus(item.id, item.status)}
                    style={{ flex: 1, background: 'transparent', border: '1px solid var(--color-primary)', color: 'var(--color-primary)', padding: '0.45rem 0.5rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem', fontFamily: 'inherit' }}
                  >
                    {item.status === 'pending' ? '✓ Mark Done' : '↺ Mark Pending'}
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{ background: 'transparent', border: '1px solid rgba(214,40,40,0.4)', color: '#ff6b6b', padding: '0.45rem 0.65rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'inherit' }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* CSS to toggle table vs cards based on screen size */}
      <style>{`
        @media (min-width: 641px) {
          .enquiry-card-list { display: none !important; }
        }
        @media (max-width: 640px) {
          .enquiry-table-wrap { display: none !important; }
          .enquiry-card-list { display: flex !important; }
        }
      `}</style>
    </div>
  );
};

export default AdminEnquiries;
