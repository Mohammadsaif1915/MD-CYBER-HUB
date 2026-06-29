/* src/components/ServiceCard/ServiceCard.jsx */
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import styles from './ServiceCard.module.css';

const ServiceCard = ({ title, description, category, slug, price = 'Fast Service' }) => {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.header}>
        <span className={styles.badge}>{category}</span>
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.footer}>
        <div>
          <span className={styles.priceLabel}>Processing</span>
          <span className={styles.price}>{price}</span>
        </div>
        <Link to={`/services/${slug}`} className={styles.link}>
          Details <FaArrowRight size={12} />
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
