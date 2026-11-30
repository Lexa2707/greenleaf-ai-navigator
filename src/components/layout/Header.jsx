import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { to: '/', label: 'Главная' },
  { to: '/history', label: 'История' },
];

export default function Header() {
  const location = useLocation();
  const currentPath = location.pathname;

  const styles = {
    header: {
      backgroundColor: '#ffffff',
      borderBottom: '2px solid #2c5530',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      textDecoration: 'none',
      color: '#2c5530',
      fontSize: '20px',
      fontWeight: 'bold',
      transition: 'opacity 0.2s'
    },
    logoIcon: {
      fontSize: '26px',
      lineHeight: 1
    },
    logoText: {
      letterSpacing: '0.3px'
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    link: {
      padding: '8px 16px',
      fontSize: '14px',
      fontWeight: '600',
      color: '#555',
      textDecoration: 'none',
      borderRadius: '6px',
      transition: 'all 0.2s',
      border: '1px solid transparent'
    },
    linkActive: {
      color: '#2c5530',
      backgroundColor: '#e8f5e9',
      border: '1px solid #2c5530'
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🌿</span>
          <span style={styles.logoText}>Greenleaf AI Navigator</span>
        </Link>

        <nav style={styles.nav}>
          {NAV_LINKS.map(link => {
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  ...styles.link,
                  ...(isActive ? styles.linkActive : {})
                }}
                onMouseOver={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#2c5530';
                    e.currentTarget.style.backgroundColor = '#f5f5f5';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = '#555';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}