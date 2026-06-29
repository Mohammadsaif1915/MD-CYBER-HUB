/* src/components/CategoryCard/CategoryCard.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import styles from './CategoryCard.module.css';

const CategoryCard = ({ title, description, icon: IconComponent, serviceCount, onClick }) => {
  return (
    <motion.div
      className={styles.card}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.iconWrapper}>
        {IconComponent && <IconComponent size={28} />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <span className={styles.serviceCount}>{serviceCount} Services</span>
    </motion.div>
  );
};

export default CategoryCard;
