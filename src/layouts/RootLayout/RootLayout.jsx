/* src/layouts/RootLayout/RootLayout.jsx */
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import FloatingCall from '../../components/FloatingCall/FloatingCall';
import FloatingWhatsApp from '../../components/FloatingWhatsApp/FloatingWhatsApp';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';
import styles from './RootLayout.module.css';

const RootLayout = () => {
  return (
    <div className={styles.wrapper}>
      <Navbar />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
      <Footer />
      <FloatingCall />
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
};

export default RootLayout;
