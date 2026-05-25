import React, { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={styles.logoSvg}>
            <circle cx="12" cy="12" r="8" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="m2 12 10-10 10 10-10 10z" strokeDasharray="3 3" opacity="0.6" />
          </svg>
          <span className="font-space" style={styles.logoText}>Cosmic<span style={{ color: 'var(--accent-cyan)' }}>Explorers</span></span>
        </div>

        {/* Desktop Menu */}
        <nav style={styles.desktopNav}>
          <button style={styles.navLink} onClick={() => scrollToSection('about-section')}>About</button>
          <button style={styles.navLink} onClick={() => scrollToSection('video-section')}>Innovation</button>
          <button style={styles.navLink} onClick={() => scrollToSection('planet-grid-section')}>Explore Data</button>
          <button style={styles.navLink} onClick={() => scrollToSection('planet-table-section')}>Database</button>
          <button className="glass-button cyan" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => scrollToSection('contact-section')}>
            Contact Us
          </button>
        </nav>

        {/* Mobile Hamburger Button */}
        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          <div style={{ ...styles.bar, transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></div>
          <div style={{ ...styles.bar, opacity: menuOpen ? 0 : 1 }}></div>
          <div style={{ ...styles.bar, transform: menuOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></div>
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <div style={styles.mobileNav} className="glass-panel">
          <button style={styles.mobileNavLink} onClick={() => scrollToSection('about-section')}>About</button>
          <button style={styles.mobileNavLink} onClick={() => scrollToSection('video-section')}>Innovation</button>
          <button style={styles.mobileNavLink} onClick={() => scrollToSection('planet-grid-section')}>Explore Data</button>
          <button style={styles.mobileNavLink} onClick={() => scrollToSection('planet-table-section')}>Database</button>
          <button className="glass-button cyan" style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }} onClick={() => scrollToSection('contact-section')}>
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(2, 6, 23, 0.7)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    height: '70px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  logoSvg: {
    animation: 'spin 12s linear infinite',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: '800',
    color: '#fff',
  },
  desktopNav: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: 'var(--text-secondary)',
    fontFamily: "var(--font-space)",
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'color 0.2s',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    justifyContent: 'space-between',
    width: '24px',
    height: '18px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  bar: {
    width: '100%',
    height: '2px',
    backgroundColor: '#fff',
    transition: '0.3s',
  },
  mobileNav: {
    position: 'absolute',
    top: '75px',
    left: '24px',
    right: '24px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    zIndex: 99,
  },
  mobileNavLink: {
    background: 'none',
    border: 'none',
    color: '#fff',
    fontFamily: "var(--font-space)",
    fontSize: '1rem',
    textAlign: 'left',
    padding: '8px 0',
    cursor: 'pointer',
  },
};

// Add desktop/mobile switching in media queries
const styleElement = document.createElement('style');
styleElement.innerHTML = `
  @media (max-width: 768px) {
    header nav {
      display: none !important;
    }
    header button[style*="display: none"] {
      display: flex !important;
    }
  }
`;
document.head.appendChild(styleElement);
