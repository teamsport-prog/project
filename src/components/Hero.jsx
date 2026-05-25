import React from 'react';

export default function Hero() {
  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-section" style={styles.hero}>
      <div className="grid-layout" style={styles.container}>
        {/* Text Area */}
        <div style={styles.textContainer}>
          <div style={styles.badge} className="font-space">
            <span>🚀 Cosmic Mission 2026</span>
          </div>
          <h1 className="font-space text-gradient" style={styles.title}>
            Explore Our Solar <br />
            System Through Data
          </h1>
          <p style={styles.description}>
            Journey across millions of kilometers of deep space. Fetch real-time planetary stats, analyze distances, and uncover the mysteries of our celestial neighbors.
          </p>
          <div style={styles.buttonGroup}>
            <button 
              className="glass-button cyan" 
              onClick={() => handleScroll('planet-grid-section')}
            >
              Explore the Data
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </button>
            <button 
              className="glass-button" 
              onClick={() => handleScroll('contact-section')}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Orbiting / Spinning Globe Area */}
        <div style={styles.globeContainer}>
          <div style={styles.orbitRing}>
            <div style={styles.orbitPlanet}></div>
          </div>
          <div style={styles.orbitRing2}>
            <div style={styles.orbitPlanet2}></div>
          </div>
          <div style={styles.globeGlow}></div>
          <div style={styles.globe}>
            <div style={styles.globeOverlay}></div>
            {/* continent lines animation using CSS background */}
            <div style={styles.globeMap}></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: 'calc(100vh - 70px)',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 0 80px 0',
  },
  container: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    alignItems: 'center',
    gap: '40px',
    width: '100%',
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    zIndex: 2,
  },
  badge: {
    background: 'rgba(6, 182, 212, 0.1)',
    border: '1px solid rgba(6, 182, 212, 0.2)',
    color: 'var(--accent-cyan)',
    padding: '6px 12px',
    borderRadius: '100px',
    fontSize: '0.8rem',
    fontWeight: '600',
    marginBottom: '20px',
    boxShadow: 'var(--cyan-glow)',
  },
  title: {
    fontSize: '3.5rem',
    lineHeight: '1.15',
    fontWeight: '900',
    marginBottom: '24px',
  },
  description: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    marginBottom: '36px',
    maxWidth: '540px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  globeContainer: {
    position: 'relative',
    width: '320px',
    height: '320px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  globe: {
    width: '240px',
    height: '240px',
    borderRadius: '50%',
    background: 'radial-gradient(circle at 30% 30%, #3b82f6 0%, #1e3a8a 60%, #030712 100%)',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 60px rgba(59, 130, 246, 0.4), inset -20px -20px 50px rgba(0, 0, 0, 0.8), inset 20px 20px 50px rgba(255, 255, 255, 0.15)',
  },
  globeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: '50%',
    background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, transparent 50%, rgba(0, 0, 0, 0.7) 100%)',
    pointerEvents: 'none',
    zIndex: 2,
  },
  globeMap: {
    position: 'absolute',
    width: '200%',
    height: '100%',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'%3E%3Cpath d='M20,40 Q40,30 60,40 T100,50 T140,30 T180,60 T220,40 T260,30 T300,50 T340,30 T380,45' fill='none' stroke='rgba(255,255,255,0.15)' stroke-width='2'/%3E%3Cpath d='M10,80 Q50,70 90,85 T170,75 T250,90 T330,80 T390,75' fill='none' stroke='rgba(255,255,255,0.15)' stroke-width='2'/%3E%3Cpath d='M30,120 Q80,130 130,110 T230,130 T330,120 T370,115' fill='none' stroke='rgba(255,255,255,0.15)' stroke-width='2'/%3E%3Ccircle cx='45' cy='60' r='6' fill='rgba(6, 182, 212, 0.4)'/%3E%3Ccircle cx='180' cy='110' r='8' fill='rgba(139, 92, 246, 0.4)'/%3E%3Ccircle cx='290' cy='50' r='5' fill='rgba(59, 130, 246, 0.4)'/%3E%3C/svg%3E")`,
    backgroundSize: 'contain',
    animation: 'panMap 20s linear infinite',
    zIndex: 1,
    opacity: 0.8,
  },
  globeGlow: {
    position: 'absolute',
    width: '260px',
    height: '260px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)',
    zIndex: 0,
    animation: 'pulseGlow 4s ease-in-out infinite alternate',
  },
  orbitRing: {
    position: 'absolute',
    width: '320px',
    height: '320px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '50%',
    zIndex: 0,
    animation: 'spin 18s linear infinite',
    pointerEvents: 'none',
  },
  orbitPlanet: {
    position: 'absolute',
    top: '30px',
    left: '30px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-cyan)',
    boxShadow: 'var(--cyan-glow)',
  },
  orbitRing2: {
    position: 'absolute',
    width: '420px',
    height: '420px',
    border: '1px dashed rgba(255, 255, 255, 0.03)',
    borderRadius: '50%',
    zIndex: -1,
    animation: 'spin 30s linear infinite reverse',
    pointerEvents: 'none',
  },
  orbitPlanet2: {
    position: 'absolute',
    top: '60px',
    right: '60px',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-purple)',
  },
};

// Injection of animations into head
const styleEl = document.createElement('style');
styleEl.innerHTML = `
  @keyframes panMap {
    0% { background-position-x: 0px; }
    100% { background-position-x: 400px; }
  }
  @keyframes pulseGlow {
    0% { transform: scale(0.95); opacity: 0.7; }
    100% { transform: scale(1.05); opacity: 1; }
  }
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @media (max-width: 968px) {
    #hero-section div[style*="grid-template-columns"] {
      grid-template-columns: 1fr !important;
      text-align: center;
      gap: 50px;
    }
    #hero-section div[style*="align-items: flex-start"] {
      align-items: center !important;
    }
    #hero-section h1 {
      font-size: 2.5rem !important;
    }
    #hero-section div[style*="width: 320px"] {
      width: 260px !important;
      height: 260px !important;
    }
    #hero-section div[style*="width: 240px"] {
      width: 180px !important;
      height: 180px !important;
    }
    #hero-section div[style*="width: 260px"] {
      width: 200px !important;
      height: 200px !important;
    }
    #hero-section div[style*="width: 320px"][style*="border: 1px"] {
      width: 240px !important;
      height: 240px !important;
    }
  }
`;
document.head.appendChild(styleEl);
