/* src/components/PageBanner/PageBanner.jsx */
import React from 'react';
import { motion } from 'framer-motion';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import styles from './PageBanner.module.css';

const PageBanner = ({ title, subtitle, breadcrumbs }) => {
  return (
    <div className={styles.banner}>
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Breadcrumb items={breadcrumbs} />
          <h1 className={`${styles.title} text-gradient`}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </motion.div>
      </div>
    </div>
  );
};

export default PageBanner;
