import React from 'react';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="grid-layout" style={styles.container}>
        {/* About Team */}
        <div style={styles.sectionCol}>
          <h4 className="font-space" style={styles.colTitle}>About The Crew</h4>
          <p style={styles.aboutText}>
            We are <strong>Cosmic Explorers</strong>, a squad of passionate junior developers building data portals for space missions.
          </p>
          <p style={styles.aboutText}>
            First names of our team crew: <strong>Alex</strong>, <strong>Jordan</strong>, <strong>Taylor</strong>, and <strong>Morgan</strong>.
          </p>
        </div>

        {/* Links */}
        <div style={styles.sectionCol}>
          <h4 className="font-space" style={styles.colTitle}>Affiliation</h4>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              <a href="https://tsacademyonline.com/" target="_blank" rel="noopener noreferrer" style={styles.link}>
                🚀 TS Academy Homepage
              </a>
            </li>
            <li style={styles.listItem}>
              <span style={{ color: 'var(--text-secondary)' }}>Course: Web Development 101</span>
            </li>
            <li style={styles.listItem}>
              <span style={{ color: 'var(--text-secondary)' }}>Cohort: Capstone Assignment 2026</span>
            </li>
          </ul>
        </div>

        {/* Repository / Git */}
        <div style={styles.sectionCol}>
          <h4 className="font-space" style={styles.colTitle}>Repository</h4>
          <p style={styles.aboutText}>
            Access the official codebase for this project on GitHub.
          </p>
          <div style={{ marginTop: '12px' }}>
            <a 
              href="https://github.com/cosmos-explorers/space-data-explorer" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass-button"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              GitHub Project Repo
            </a>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div style={styles.bottomRow}>
        <div className="grid-layout" style={styles.bottomContainer}>
          <p style={styles.copyText}>
            &copy; 2026 Cosmic Explorers. All rights reserved. Created for TS Academy Capstone Project.
          </p>
          <div style={styles.metaBadge} className="font-space">
            STATUS: SYSTEM READY
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#010409',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '60px 0 0 0',
    marginTop: 'auto',
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr 1fr',
    gap: '40px',
    paddingBottom: '40px',
  },
  sectionCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  colTitle: {
    fontSize: '1rem',
    color: '#fff',
    textTransform: 'uppercase',
  },
  aboutText: {
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontSize: '0.9rem',
  },
  list: {
    listStyleType: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  listItem: {
    fontSize: '0.9rem',
  },
  link: {
    color: 'var(--accent-cyan)',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  bottomRow: {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '24px 0',
    background: 'rgba(0, 0, 0, 0.3)',
  },
  bottomContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  copyText: {
    color: 'rgba(255, 255, 255, 0.35)',
    fontSize: '0.8rem',
  },
  metaBadge: {
    background: 'rgba(16, 185, 129, 0.1)',
    color: '#10b981',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    borderRadius: '4px',
    padding: '2px 8px',
    fontSize: '0.7rem',
  },
};

// Footer CSS hover bindings
const styleEl = document.createElement('style');
styleEl.innerHTML += `
  footer a:hover {
    color: #fff !important;
    text-decoration: underline !important;
  }
  @media (max-width: 768px) {
    footer div[style*="grid-template-columns"] {
      grid-template-columns: 1fr !important;
      gap: 30px !important;
    }
  }
`;
document.head.appendChild(styleEl);
