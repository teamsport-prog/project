import React from 'react';

export default function SpaceVideo() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="video-section" style={styles.section} className="glass-panel">
      <div className="grid-layout" style={styles.container}>
        {/* Video Wrapper */}
        <div style={styles.videoWrapper}>
          <div style={styles.videoGlow}></div>
          <video 
            src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1611-large.mp4" 
            autoPlay 
            muted 
            loop 
            playsInline
            style={styles.video}
          />
          {/* Futuristic corner borders overlay */}
          <div style={styles.cornerTL}></div>
          <div style={styles.cornerTR}></div>
          <div style={styles.cornerBL}></div>
          <div style={styles.cornerBR}></div>
        </div>

        {/* Narrative Content */}
        <div style={styles.content}>
          <h2 className="font-space text-gradient" style={styles.heading}>
            How Humans Innovate to Understand Space
          </h2>
          <p style={styles.text}>
            Our voyage into the cosmos relies on powerful robotic scouts, orbiting telescopes, and advanced data pipelines. By capturing light across different spectrums, we map out far-away stars and detail the chemical signatures of distant solar systems.
          </p>
          <p style={styles.text}>
            Every planetary image, table row, and coordinates we fetch brings us one step closer to understanding our place in the universe.
          </p>
          <div style={{ marginTop: '24px' }}>
            <button 
              className="glass-button cyan"
              onClick={() => handleScroll('contact-section')}
            >
              Ask a Scientist
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    margin: '40px 24px',
    borderRadius: '24px',
    padding: '60px 0',
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.4) 0%, rgba(11, 21, 40, 0.6) 100%)',
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    alignItems: 'center',
    gap: '48px',
  },
  videoWrapper: {
    position: 'relative',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: 'var(--blue-glow)',
    aspectRatio: '16/9',
    display: 'flex',
  },
  videoGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    boxShadow: 'inset 0 0 40px rgba(0, 0, 0, 0.6)',
    zIndex: 1,
    pointerEvents: 'none',
  },
  video: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  heading: {
    fontSize: '2.25rem',
    fontWeight: '800',
    lineHeight: '1.2',
  },
  text: {
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontSize: '1.05rem',
  },
  // Sci-fi corners styling
  cornerTL: {
    position: 'absolute', top: '10px', left: '10px', width: '12px', height: '12px',
    borderTop: '2px solid var(--accent-cyan)', borderLeft: '2px solid var(--accent-cyan)', zIndex: 2
  },
  cornerTR: {
    position: 'absolute', top: '10px', right: '10px', width: '12px', height: '12px',
    borderTop: '2px solid var(--accent-cyan)', borderRight: '2px solid var(--accent-cyan)', zIndex: 2
  },
  cornerBL: {
    position: 'absolute', bottom: '10px', left: '10px', width: '12px', height: '12px',
    borderBottom: '2px solid var(--accent-cyan)', borderLeft: '2px solid var(--accent-cyan)', zIndex: 2
  },
  cornerBR: {
    position: 'absolute', bottom: '10px', right: '10px', width: '12px', height: '12px',
    borderBottom: '2px solid var(--accent-cyan)', borderRight: '2px solid var(--accent-cyan)', zIndex: 2
  },
};

// Injection of media queries into head
const styleEl = document.createElement('style');
styleEl.innerHTML += `
  @media (max-width: 968px) {
    #video-section div[style*="grid-template-columns"] {
      grid-template-columns: 1fr !important;
      gap: 32px !important;
    }
    #video-section h2 {
      font-size: 1.8rem !important;
    }
  }
`;
document.head.appendChild(styleEl);
