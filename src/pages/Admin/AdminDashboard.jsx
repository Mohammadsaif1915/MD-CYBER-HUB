/* src/pages/Admin/AdminDashboard.jsx */
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { FaFileAlt, FaFolder, FaEnvelopeOpen, FaStar } from 'react-icons/fa';

const statusBadge = (status) => ({
  display: 'inline-block',
  padding: '0.2rem 0.55rem',
  borderRadius: '4px',
  fontSize: '0.72rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  background: status === 'pending' ? 'rgba(214, 40, 40, 0.15)' : 'rgba(46, 196, 182, 0.15)',
  color: status === 'pending' ? 'var(--color-secondary)' : 'var(--color-success)',
});

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [adminStats, enquiries] = await Promise.all([
          api.getAdminStats(),
          api.getEnquiries(),
        ]);
        setStats(adminStats);
        setRecentEnquiries(enquiries.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { label: 'Total Services', value: stats.totalServices, icon: FaFileAlt, bg: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)' },
    { label: 'Categories', value: stats.totalCategories, icon: FaFolder, bg: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)' },
    { label: 'Pending Enquiries', value: stats.pendingEnquiries, icon: FaEnvelopeOpen, bg: 'rgba(214, 40, 40, 0.1)', color: 'var(--color-secondary)' },
    { label: 'Average Rating', value: `${stats.averageRating} / 5`, icon: FaStar, bg: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)' },
  ];

  return (
    <div>
      <h2 style={{ fontFamily: 'Outfit', fontSize: 'clamp(1.35rem, 4vw, 1.75rem)', marginBottom: '1.5rem' }}>
        Dashboard Overview
      </h2>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
      }}>
        {statCards.map(({ label, value, icon: Icon, bg, color }) => (
          <div key={label} style={{
            background: 'var(--color-card-dark)',
            border: '1px solid var(--color-border)',
            borderRadius: '12px',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '8px',
              background: bg, color, display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Icon size={20} />
            </div>
            <div style={{ minWidth: 0 }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', display: 'block', whiteSpace: 'nowrap' }}>{label}</span>
              <strong style={{ fontSize: '1.4rem', lineHeight: 1.2 }}>{value}</strong>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Enquiries */}
      <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem' }}>
        <h3 style={{ fontFamily: 'Outfit', fontSize: '1.15rem', marginBottom: '1.25rem' }}>Recent Callback Requests</h3>

        {/* Desktop Table */}
        <div style={{ overflowX: 'auto', display: 'block' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '580px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
                <th style={{ padding: '0.6rem 0.5rem' }}>Name</th>
                <th style={{ padding: '0.6rem 0.5rem' }}>Phone</th>
                <th style={{ padding: '0.6rem 0.5rem' }}>Service</th>
                <th style={{ padding: '0.6rem 0.5rem' }}>Date</th>
                <th style={{ padding: '0.6rem 0.5rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentEnquiries.map((enq) => (
                <tr key={enq.id} style={{ borderBottom: '1px solid #222', fontSize: '0.88rem' }}>
                  <td style={{ padding: '0.85rem 0.5rem', fontWeight: 600 }}>{enq.name}</td>
                  <td style={{ padding: '0.85rem 0.5rem', color: 'var(--color-text-muted)' }}>{enq.phone}</td>
                  <td style={{ padding: '0.85rem 0.5rem' }}>{enq.service || enq.serviceTitle || '—'}</td>
                  <td style={{ padding: '0.85rem 0.5rem', color: 'var(--color-text-muted)' }}>{enq.date}</td>
                  <td style={{ padding: '0.85rem 0.5rem' }}>
                    <span style={statusBadge(enq.status)}>{enq.status}</span>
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

export default AdminDashboard;
