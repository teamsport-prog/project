import React, { useState } from 'react';

export default function PlanetTable({ planets }) {
  const [sortConfig, setSortConfig] = useState({ key: 'distanceFromSun', direction: 'ascending' });

  const sortedPlanets = [...planets].sort((a, b) => {
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];

    // Handle strings vs numbers
    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    if (aVal < bVal) {
      return sortConfig.direction === 'ascending' ? -1 : 1;
    }
    if (aVal > bVal) {
      return sortConfig.direction === 'ascending' ? 1 : -1;
    }
    return 0;
  });

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'ascending' ? '🔼' : '🔽';
  };

  return (
    <section id="planet-table-section" style={styles.section}>
      <div className="grid-layout">
        {/* Title */}
        <div style={styles.header}>
          <h2 className="font-space text-gradient" style={styles.heading}>
            Planetary Distance Database
          </h2>
          <p style={styles.subheading}>
            An interactive reference table listing the scientific telemetry. Click column headers to sort by name or distance.
          </p>
        </div>

        {/* Table container with horizontal scroll */}
        <div style={styles.tableWrapper} className="glass-panel">
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeaderRow}>
                <th style={{ ...styles.th, ...styles.thSort }} onClick={() => requestSort('planet')}>
                  Planet Name <span style={styles.sortIndicator}>{getSortIcon('planet')}</span>
                </th>
                <th style={{ ...styles.th, ...styles.thSort }} onClick={() => requestSort('distanceFromSun')}>
                  Distance from Sun (Million km) <span style={styles.sortIndicator}>{getSortIcon('distanceFromSun')}</span>
                </th>
                <th style={styles.th}>Distance relative to Earth</th>
                <th style={styles.th}>Classification</th>
              </tr>
            </thead>
            <tbody>
              {sortedPlanets.map((p, idx) => {
                const relativeToEarth = (p.distanceFromSun / 149.6).toFixed(2);
                let classification = 'Terrestrial';
                if (p.planet === 'Jupiter' || p.planet === 'Saturn') classification = 'Gas Giant';
                else if (p.planet === 'Uranus' || p.planet === 'Neptune') classification = 'Ice Giant';
                else if (p.planet === 'Pluto') classification = 'Dwarf Planet';

                return (
                  <tr key={idx} style={styles.tr}>
                    <td style={styles.td}>
                      <div style={styles.planetCell}>
                        <img 
                          src={p.image} 
                          alt="" 
                          style={styles.smallImg}
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=50&auto=format&fit=crop'; }}
                        />
                        <strong className="font-space" style={{ color: '#fff' }}>{p.planet}</strong>
                      </div>
                    </td>
                    <td style={styles.td}>
                      <span className="font-space" style={{ color: 'var(--accent-cyan)', fontWeight: '600' }}>
                        {p.distanceFromSun.toLocaleString()}
                      </span>
                    </td>
                    <td style={styles.td}>
                      {relativeToEarth} AU
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.badge,
                        backgroundColor: classification === 'Terrestrial' ? 'rgba(59, 130, 246, 0.15)' :
                                         classification === 'Gas Giant' ? 'rgba(139, 92, 246, 0.15)' :
                                         classification === 'Ice Giant' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(148, 163, 184, 0.15)',
                        color: classification === 'Terrestrial' ? '#60a5fa' :
                               classification === 'Gas Giant' ? '#c084fc' :
                               classification === 'Ice Giant' ? '#22d3ee' : '#cbd5e1',
                        borderColor: classification === 'Terrestrial' ? 'rgba(59, 130, 246, 0.3)' :
                                     classification === 'Gas Giant' ? 'rgba(139, 92, 246, 0.3)' :
                                     classification === 'Ice Giant' ? 'rgba(6, 182, 212, 0.3)' : 'rgba(148, 163, 184, 0.3)',
                      }}>
                        {classification}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: '80px 0',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
  },
  heading: {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '12px',
  },
  subheading: {
    color: 'var(--text-secondary)',
    fontSize: '1.05rem',
    maxWidth: '650px',
    margin: '0 auto',
  },
  tableWrapper: {
    overflowX: 'auto',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    minWidth: '700px',
  },
  tableHeaderRow: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(15, 23, 42, 0.4)',
  },
  th: {
    padding: '18px 24px',
    fontSize: '0.85rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    color: 'var(--text-secondary)',
    fontFamily: 'var(--font-space)',
  },
  thSort: {
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'color 0.2s',
  },
  sortIndicator: {
    marginLeft: '6px',
    fontSize: '0.75rem',
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
    transition: 'background 0.2s',
  },
  td: {
    padding: '16px 24px',
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
  },
  planetCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  smallImg: {
    width: '32px',
    height: '32px',
    objectFit: 'contain',
  },
  badge: {
    padding: '4px 10px',
    borderRadius: '100px',
    fontSize: '0.8rem',
    fontWeight: '500',
    border: '1px solid',
  },
};

// CSS injection for tr hover and thHover
const styleEl = document.createElement('style');
styleEl.innerHTML += `
  #planet-table-section table tbody tr:hover {
    background: rgba(255, 255, 255, 0.02);
  }
  #planet-table-section table th:hover {
    color: #fff !important;
  }
  @media (max-width: 768px) {
    #planet-table-section h2 {
      font-size: 1.8rem !important;
    }
  }
`;
document.head.appendChild(styleEl);
