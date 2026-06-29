/* src/components/Breadcrumb/Breadcrumb.jsx */
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronRight } from 'react-icons/fa';
import styles from './Breadcrumb.module.css';

const Breadcrumb = ({ items }) => {
  const location = useLocation();

  let breadcrumbItems = items;

  if (!breadcrumbItems) {
    const pathnames = location.pathname.split('/').filter((x) => x);
    breadcrumbItems = [
      { label: 'Home', path: '/' },
      ...pathnames.map((value, index) => {
        const path = `/${pathnames.slice(0, index + 1).join('/')}`;
        const label = value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, ' ');
        return { label, path };
      }),
    ];
  }

  // Filter out duplicate home if nested
  return (
    <nav aria-label="breadcrumb">
      <ol className={styles.breadcrumb}>
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          return (
            <li key={index} className={styles.item}>
              {isLast ? (
                <span className={styles.active}>{item.label}</span>
              ) : (
                <Link to={item.path} className={styles.link}>
                  {item.label}
                </Link>
              )}
              {!isLast && (
                <span className={styles.separator}>
                  <FaChevronRight size={10} />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
