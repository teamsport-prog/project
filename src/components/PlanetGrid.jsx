import React, { useState } from 'react';

export default function PlanetGrid({ planets, loading, error }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlanets = planets.filter((p) =>
    p.planet.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="planet-grid-section" style={styles.section}>
      <div className="grid-layout">
        {/* Title */}
        <div style={styles.header}>
          <h2 className="font-space text-gradient" style={styles.heading}>
            Visualizing the Difference Between Planets
          </h2>
          <p style={styles.subheading}>
            Here is the dynamic data fetched directly from the database. Look at each planet's scale and distance from the Sun!
          </p>

          {/* Search bar for premium feel */}
          <div style={styles.searchWrapper}>
            <svg style={styles.searchIcon} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input 
              type="text" 
              placeholder="Search a planet (e.g. Earth, Mars)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.searchInput}
            />
          </div>
        </div>

        {/* Loading and Error States */}
        {loading && (
          <div style={styles.loaderContainer}>
            <div style={styles.spinner}></div>
            <p className="font-space" style={{ color: 'var(--accent-cyan)' }}>FETCHING DOCKING PROTOCOLS...</p>
          </div>
        )}

        {error && (
          <div style={styles.errorContainer} className="glass-panel">
            <p style={{ color: '#f87171', fontWeight: 'bold' }}>⚠️ Telemetry Offline</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{error}</p>
          </div>
        )}

        {/* Grid cards */}
        {!loading && !error && (
          <div style={styles.grid}>
            {filteredPlanets.map((item, idx) => (
              <figure key={idx} style={styles.card} className="glass-panel">
                <div style={styles.imageContainer}>
                  <div style={styles.cardGlow}></div>
                  <img 
                    src={item.image} 
                    alt={`Scenic visual representation of the planet ${item.planet}`}
                    style={styles.image}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = `https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=300&auto=format&fit=crop`; // Fallback
                    }}
                  />
                  <div style={styles.indexTag} className="font-space">#{idx + 1}</div>
                </div>
                
                <figcaption style={styles.caption}>
                  <h3 className="font-space" style={styles.planetName}>{item.planet}</h3>
                  <div style={styles.statRow}>
                    <span style={styles.statLabel}>Distance from Sun:</span>
                    <span style={styles.statVal} className="font-space">
                      {item.distanceFromSun} <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>M km</span>
                    </span>
                  </div>
                  <div style={styles.progressBarWrapper}>
                    <div style={{
                      ...styles.progressBar,
                      width: `${Math.min(100, (item.distanceFromSun / 5906.4) * 100)}%`
                    }}></div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        {!loading && !error && filteredPlanets.length === 0 && (
          <div style={styles.noResults}>
            <p>No planets found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0',
    position: 'relative',
  },
  header: {
    textAlign: 'center',
    marginBottom: '50px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  heading: {
    fontSize: '2.5rem',
    fontWeight: '800',
    lineHeight: '1.2',
  },
  subheading: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: '650px',
  },
  searchWrapper: {
    position: 'relative',
    width: '100%',
    maxWidth: '450px',
    marginTop: '20px',
  },
  searchIcon: {
    position: 'absolute',
    left: '16px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-secondary)',
  },
  searchInput: {
    width: '100%',
    padding: '14px 16px 14px 48px',
    borderRadius: '100px',
    background: 'rgba(15, 23, 42, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.3s',
  },
  loaderContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    padding: '60px 0',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid rgba(6, 182, 212, 0.15)',
    borderTopColor: 'var(--accent-cyan)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  errorContainer: {
    padding: '30px',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '30px',
  },
  card: {
    overflow: 'hidden',
    transition: 'transform 0.4s cubic-bezier(0.165, 0.84, 0.44, 1), border-color 0.3s',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'pointer',
  },
  imageContainer: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
    background: '#040d21',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardGlow: {
    position: 'absolute',
    width: '140px',
    height: '140px',
    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  image: {
    width: '120px',
    height: '120px',
    objectFit: 'contain',
    zIndex: 1,
    transition: 'transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)',
    filter: 'drop-shadow(0 0 15px rgba(255, 255, 255, 0.1))',
  },
  indexTag: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: 'rgba(2, 6, 23, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '6px',
    padding: '3px 8px',
    fontSize: '0.75rem',
    color: 'var(--accent-cyan)',
    zIndex: 2,
  },
  caption: {
    padding: '20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flexGrow: 1,
  },
  planetName: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#fff',
  },
  statRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  statVal: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#fff',
  },
  progressBarWrapper: {
    width: '100%',
    height: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '2px',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, var(--accent-blue), var(--accent-cyan))',
    borderRadius: '2px',
  },
  noResults: {
    textAlign: 'center',
    padding: '40px 0',
    color: 'var(--text-secondary)',
    fontSize: '1.1rem',
  },
};
