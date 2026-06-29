/* src/components/TestimonialCard/TestimonialCard.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import styles from './TestimonialCard.module.css';

const TestimonialCard = ({ name, review, rating = 5, source = 'Google Review' }) => {
  // Generate first letter of name for placeholder avatar
  const avatarLetter = name ? name.charAt(0) : 'U';

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.rating}>
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar
            key={i}
            size={14}
            color={i < rating ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.15)'}
          />
        ))}
      </div>
      <p className={styles.quote}>"{review}"</p>
      <div className={styles.authorWrapper}>
        <div className={styles.avatar}>{avatarLetter}</div>
        <div className={styles.info}>
          <span className={styles.name}>{name}</span>
          <span className={styles.source}>{source}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
