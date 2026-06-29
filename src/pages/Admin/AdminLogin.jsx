/* src/pages/Admin/AdminLogin.jsx */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState('');

  // Redirect if already logged in
  useEffect(() => {
    if (localStorage.getItem('adminToken')) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await api.adminLogin(credentials.username, credentials.password);
      if (response.success) {
        localStorage.setItem('adminToken', response.token);
        navigate('/admin/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* Animated background blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.blob3} />

      {/* Back to home */}
      <button onClick={() => navigate('/')} style={styles.backBtn}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 5l-7 7 7 7"/>
        </svg>
        Back to Home
      </button>

      {/* Card */}
      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoWrap}>
          <div style={styles.logoBg}>
            <img src="/favicon.svg" alt="MD Cyber Hub" style={styles.logoImg} />
          </div>
        </div>

        <h1 style={styles.title}>Admin Portal</h1>
        <p style={styles.subtitle}>MD Cyber Hub · Secure Staff Access</p>

        {/* Divider */}
        <div style={styles.divider} />

        {/* Error */}
        {error && (
          <div style={styles.errorBox}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={styles.form}>
          {/* Username */}
          <div style={styles.fieldWrap}>
            <label style={styles.label}>Username</label>
            <div style={{ position: 'relative' }}>
              <span style={styles.fieldIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
              </span>
              <input
                type="text"
                name="username"
                required
                autoComplete="username"
                value={credentials.username}
                onChange={handleChange}
                onFocus={() => setFocused('username')}
                onBlur={() => setFocused('')}
                placeholder="Enter admin username"
                style={{
                  ...styles.input,
                  borderColor: focused === 'username' ? '#FFD000' : error ? 'rgba(214,40,40,0.5)' : 'rgba(255,255,255,0.1)',
                  boxShadow: focused === 'username' ? '0 0 0 3px rgba(255,208,0,0.12)' : 'none',
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div style={styles.fieldWrap}>
            <label style={styles.label}>Password</label>
            <div style={{ position: 'relative' }}>
              <span style={styles.fieldIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                required
                autoComplete="current-password"
                value={credentials.password}
                onChange={handleChange}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused('')}
                placeholder="Enter password"
                style={{
                  ...styles.input,
                  borderColor: focused === 'password' ? '#FFD000' : error ? 'rgba(214,40,40,0.5)' : 'rgba(255,255,255,0.1)',
                  boxShadow: focused === 'password' ? '0 0 0 3px rgba(255,208,0,0.12)' : 'none',
                  paddingRight: '3rem',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={styles.eyeBtn}
                tabIndex={-1}
                aria-label="Toggle password visibility"
              >
                {showPass ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.submitBtn,
              opacity: loading ? 0.75 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                <span style={styles.spinner} />
                Signing In…
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                Sign In
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            )}
          </button>
        </form>

        <p style={styles.footNote}>
          🔒 Authorised personnel only. All login attempts are monitored.
        </p>
      </div>

      <style>{`
        @keyframes blobFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        #admin-username::placeholder, #admin-password::placeholder {
          color: rgba(255,255,255,0.2);
        }
        input:-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px #0e0e1a inset !important;
          -webkit-text-fill-color: #fff !important;
        }
      `}</style>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0a0a0f 0%, #0e0e1a 50%, #0a0c10 100%)',
    position: 'relative',
    overflow: 'hidden',
    padding: '2rem',
    fontFamily: "'Inter', 'Outfit', sans-serif",
  },
  blob1: {
    position: 'absolute',
    top: '-10%',
    left: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(255,208,0,0.12) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'blobFloat 8s ease-in-out infinite',
    pointerEvents: 'none',
  },
  blob2: {
    position: 'absolute',
    bottom: '-15%',
    right: '-10%',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(214,40,40,0.08) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'blobFloat 10s ease-in-out infinite reverse',
    pointerEvents: 'none',
  },
  blob3: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(255,208,0,0.05) 0%, transparent 70%)',
    borderRadius: '50%',
    animation: 'blobFloat 12s ease-in-out infinite',
    pointerEvents: 'none',
  },
  backBtn: {
    position: 'fixed',
    top: '1.5rem',
    left: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'rgba(255,255,255,0.6)',
    borderRadius: '999px',
    padding: '0.5rem 1rem',
    fontSize: '0.8rem',
    cursor: 'pointer',
    fontFamily: 'inherit',
    backdropFilter: 'blur(10px)',
    zIndex: 10,
  },
  card: {
    position: 'relative',
    zIndex: 5,
    width: '100%',
    maxWidth: '440px',
    background: 'rgba(255,255,255,0.04)',
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '24px',
    padding: '2.75rem 2.5rem',
    boxShadow: '0 32px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,208,0,0.05)',
    animation: 'fadeUp 0.5s ease both',
  },
  logoWrap: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  },
  logoBg: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,208,0,0.15) 0%, rgba(214,40,40,0.06) 60%, transparent 100%)',
    border: '2px solid rgba(255,208,0,0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 30px rgba(255,208,0,0.15), 0 0 60px rgba(255,208,0,0.05)',
  },
  logoImg: {
    width: '52px',
    height: '52px',
    objectFit: 'contain',
  },
  title: {
    fontFamily: "'Outfit', 'Inter', sans-serif",
    fontSize: '1.9rem',
    fontWeight: 800,
    color: '#ffffff',
    textAlign: 'center',
    margin: '0 0 0.25rem 0',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '0.82rem',
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
    margin: '0',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(255,208,0,0.2), transparent)',
    margin: '1.75rem 0',
  },
  errorBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'rgba(214,40,40,0.12)',
    border: '1px solid rgba(214,40,40,0.35)',
    color: '#ff6b6b',
    borderRadius: '10px',
    padding: '0.75rem 1rem',
    fontSize: '0.82rem',
    marginBottom: '1.25rem',
    lineHeight: 1.5,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.1rem',
  },
  fieldWrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  label: {
    fontSize: '0.78rem',
    fontWeight: 600,
    color: 'rgba(255,255,255,0.55)',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  fieldIcon: {
    position: 'absolute',
    left: '0.9rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255,255,255,0.3)',
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '0.8rem 1rem 0.8rem 2.75rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  },
  eyeBtn: {
    position: 'absolute',
    right: '0.9rem',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.35)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '0',
  },
  submitBtn: {
    width: '100%',
    padding: '0.9rem',
    marginTop: '0.4rem',
    background: 'linear-gradient(135deg, #FFD000 0%, #FFA800 100%)',
    color: '#0a0a0f',
    border: 'none',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: 700,
    fontFamily: "'Outfit', inherit",
    cursor: 'pointer',
    transition: 'opacity 0.2s, transform 0.1s',
    letterSpacing: '0.3px',
    boxShadow: '0 4px 24px rgba(255,208,0,0.25)',
  },
  spinner: {
    display: 'inline-block',
    width: '14px',
    height: '14px',
    border: '2px solid rgba(0,0,0,0.2)',
    borderTopColor: '#0a0a0f',
    borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
  },
  footNote: {
    marginTop: '1.5rem',
    fontSize: '0.72rem',
    color: 'rgba(255,255,255,0.22)',
    textAlign: 'center',
    lineHeight: 1.6,
  },
};

export default AdminLogin;
