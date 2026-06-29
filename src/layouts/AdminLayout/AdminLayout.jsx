/* src/layouts/AdminLayout/AdminLayout.jsx */
import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  MdDashboard, MdListAlt, MdCategory, MdOutlineQuestionAnswer,
  MdOutlineRateReview, MdSettings, MdLogout, MdArrowBack, MdMenu, MdClose,
} from 'react-icons/md';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar on route change (mobile navigation)
  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  // Lock body scroll when sidebar is open on mobile
  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const handleLogout = () => {
    navigate('/');
  };

  const adminMenu = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: MdDashboard },
    { name: 'Services', path: '/admin/services', icon: MdListAlt },
    { name: 'Categories', path: '/admin/categories', icon: MdCategory },
    { name: 'Enquiries', path: '/admin/enquiries', icon: MdOutlineQuestionAnswer },
    { name: 'Reviews', path: '/admin/reviews', icon: MdOutlineRateReview },
    { name: 'Settings', path: '/admin/settings', icon: MdSettings },
  ];

  return (
    <div className={styles.adminWrapper}>

      {/* ── Mobile backdrop overlay ── */}
      <div
        className={`${styles.backdrop} ${sidebarOpen ? styles.backdropVisible : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* ── Sidebar navigation ── */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <span>MD CYBER<span className={styles.brandHighlight}>HUB</span> Admin</span>
          {/* Close button visible on mobile */}
          <button
            className={styles.closeSidebar}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <MdClose size={22} />
          </button>
        </div>

        <nav className={styles.menu}>
          {adminMenu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `${styles.menuLink} ${isActive ? styles.menuLinkActive : ''}`
                }
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

          <button onClick={handleLogout} className={styles.logoutBtn}>
            <MdLogout size={20} />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* ── Main content area ── */}
      <div className={styles.contentArea}>
        <header className={styles.adminHeader}>
          <div className={styles.headerLeft}>
            {/* Hamburger — visible on tablet/mobile */}
            <button
              className={styles.hamburger}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <MdMenu size={22} />
            </button>

            <button
              onClick={() => navigate('/')}
              style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                fontSize: '0.82rem', cursor: 'pointer',
                color: 'var(--color-primary)', background: 'transparent',
                border: 'none', fontFamily: 'inherit',
              }}
            >
              <MdArrowBack size={16} /> Public Site
            </button>
            <h2 className={styles.headerTitle}>Portal</h2>
          </div>

          <div className={styles.adminProfile}>
            <span className={styles.adminProfileLabel}>Administrator</span>
            <div className={styles.avatar}>A</div>
          </div>
        </header>

        <main className={styles.adminMain}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
