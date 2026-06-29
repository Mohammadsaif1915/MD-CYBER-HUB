/* src/components/LoadingSpinner/LoadingSpinner.jsx */
import React from 'react';
import styles from './LoadingSpinner.module.css';

const LoadingSpinner = ({ size = 'medium', fullScreen = false }) => {
  const overlayClass = fullScreen ? styles.spinnerOverlayFullScreen : styles.spinnerOverlay;
  
  const spinnerClass = [
    styles.spinner,
    size === 'small' ? styles.spinnerSmall : '',
    size === 'large' ? styles.spinnerLarge : ''
  ].filter(Boolean).join(' ');

  return (
    <div className={overlayClass}>
      <div className={spinnerClass}></div>
    </div>
  );
};

export default LoadingSpinner;
