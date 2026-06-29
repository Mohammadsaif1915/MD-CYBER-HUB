/* src/components/SectionHeading/SectionHeading.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import styles from './SectionHeading.module.css';

const SectionHeading = ({
  title,
  subtitle,
  tagline,
  align = 'center', // center or left
}) => {
  const containerClass = `${styles.wrapper} ${styles[align]}`;

  return (
    <motion.div
      className={containerClass}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
    >
      {tagline && <span className={styles.tagline}>{tagline}</span>}
      <h2 className={`${styles.title} text-gradient`}>{title}</h2>
      <div className={styles.line}></div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </motion.div>
  );
};

export default SectionHeading;
