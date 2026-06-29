/* src/components/FloatingWhatsApp/FloatingWhatsApp.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './FloatingWhatsApp.module.css';

const FloatingWhatsApp = ({ phoneNumber = '919307290119', message = 'Hello MD Cyber Hub, I want to enquire about your services.' }) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsappBtn}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={24} />
    </motion.a>
  );
};

export default FloatingWhatsApp;
