/* src/components/Button/Button.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary', // primary, secondary, glass, outline
  disabled = false,
  fullWidth = false,
  className = '',
  icon,
  iconPosition = 'left',
  ...props
}) => {
  const buttonClass = [
    styles.btn,
    styles[variant],
    disabled ? styles.disabled : '',
    fullWidth ? styles.fullWidth : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <motion.button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className={styles.icon}>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className={styles.icon}>{icon}</span>}
    </motion.button>
  );
};

export default Button;
