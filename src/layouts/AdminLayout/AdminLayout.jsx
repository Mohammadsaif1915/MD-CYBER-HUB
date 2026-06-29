/* src/layouts/AdminLayout/AdminLayout.jsx */
import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { MdDashboard, MdListAlt, MdCategory, MdOutlineQuestionAnswer, MdOutlineRateReview, MdSettings, MdLogout, MdArrowBack } from 'react-icons/md';
import styles from './AdminLayout.module.css';

const AdminLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform mock logout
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
      
      {/* Sidebar navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          MD CYBER<span className={styles.brandHighlight}>HUB</span> Admin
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

      {/* Main dashboard content */}
      <div className={styles.contentArea}>
        <header className={styles.adminHeader}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button
              onClick={() => navigate('/')}
              style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', cursor: 'pointer', color: 'var(--color-primary)' }}
            >
              <MdArrowBack size={16} /> Public Site
            </button>
            <h2 className={styles.headerTitle}>Portal</h2>
          </div>
          <div className={styles.adminProfile}>
            <span>Administrator</span>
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
