/* src/pages/NotFound/NotFound.jsx */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import Button from '../../components/Button/Button';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
      <h1 className="text-gradient" style={{ fontFamily: 'Outfit', fontSize: '6rem', fontWeight: 800, marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontFamily: 'Outfit', fontSize: '2rem', marginBottom: '1rem' }}>Oops! Page Not Found</h2>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: '500px', marginBottom: '2.5rem', lineHeight: '1.6' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Button onClick={() => navigate('/')} variant="primary" icon={<FaHome size={16} />}>
        Back to Home
      </Button>
    </div>
  );
};

export default NotFound;
