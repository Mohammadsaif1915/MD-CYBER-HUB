/* src/components/FloatingCall/FloatingCall.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt } from 'react-icons/fa';
import styles from './FloatingCall.module.css';

const FloatingCall = ({ phoneNumber = '+919307290119' }) => {
  return (
    <motion.a
      href={`tel:${phoneNumber}`}
      className={styles.callBtn}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: 'spring', stiffness: 260, damping: 20 }}
      aria-label="Call Us"
    >
      <FaPhoneAlt size={20} />
    </motion.a>
  );
};

export default FloatingCall;
