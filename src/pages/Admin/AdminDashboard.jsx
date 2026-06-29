/* src/pages/Admin/AdminDashboard.jsx */
import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { FaFileAlt, FaFolder, FaEnvelopeOpen, FaStar } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [adminStats, enquiries] = await Promise.all([
          api.getAdminStats(),
          api.getEnquiries()
        ]);
        setStats(adminStats);
        setRecentEnquiries(enquiries.slice(0, 3)); // first 3
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h2 style={{ fontFamily: 'Outfit', fontSize: '1.75rem', marginBottom: '1.5rem' }}>Dashboard Overview</h2>
      
      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        
        <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justify: 'center' }}>
            <FaFileAlt size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Total Services</span>
            <strong style={{ fontSize: '1.5rem' }}>{stats.totalServices}</strong>
          </div>
        </div>

        <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justify: 'center' }}>
            <FaFolder size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Categories</span>
            <strong style={{ fontSize: '1.5rem' }}>{stats.totalCategories}</strong>
          </div>
        </div>

        <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'rgba(214, 40, 40, 0.1)', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', justify: 'center' }}>
            <FaEnvelopeOpen size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Pending Enquiries</span>
            <strong style={{ fontSize: '1.5rem' }}>{stats.pendingEnquiries}</strong>
          </div>
        </div>

        <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: 'rgba(255, 208, 0, 0.1)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justify: 'center' }}>
            <FaStar size={22} />
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>Average Rating</span>
            <strong style={{ fontSize: '1.5rem' }}>{stats.averageRating} / 5</strong>
          </div>
        </div>

      </div>

      {/* Recent Enquiries */}
      <div style={{ background: 'var(--color-card-dark)', border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem' }}>
        <h3 style={{ fontFamily: 'Outfit', fontSize: '1.25rem', marginBottom: '1.25rem' }}>Recent Callback Requests</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                <th style={{ padding: '0.75rem 0' }}>Enquirer Name</th>
                <th style={{ padding: '0.75rem 0' }}>Phone</th>
                <th style={{ padding: '0.75rem 0' }}>Requested Service</th>
                <th style={{ padding: '0.75rem 0' }}>Date</th>
                <th style={{ padding: '0.75rem 0' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentEnquiries.map((enq) => (
                <tr key={enq.id} style={{ borderBottom: '1px solid #222', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1rem 0', fontWeight: 600 }}>{enq.name}</td>
                  <td style={{ padding: '1rem 0' }}>{enq.phone}</td>
                  <td style={{ padding: '1rem 0' }}>{enq.service}</td>
                  <td style={{ padding: '1rem 0' }}>{enq.date}</td>
                  <td style={{ padding: '1rem 0' }}>
                    <span style={{
                      padding: '0.25rem 0.6rem',
                      borderRadius: '4px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      background: enq.status === 'pending' ? 'rgba(214, 40, 40, 0.15)' : 'rgba(46, 196, 182, 0.15)',
                      color: enq.status === 'pending' ? 'var(--color-secondary)' : 'var(--color-success)'
                    }}>
                      {enq.status}
                    </span>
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
