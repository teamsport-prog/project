import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SpaceVideo from './components/SpaceVideo';
import PlanetGrid from './components/PlanetGrid';
import PlanetTable from './components/PlanetTable';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Central data fetch using standard Fetch API
    fetch('/planets.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Data pipeline error: status code ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setPlanets(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch operation failed:', err);
        setError(err.message || 'Unable to establish link with planet database.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="app-container">
      {/* 1. Header Navigation */}
      <Header />

      <main>
        {/* 2. Hero Section with Globe Animation */}
        <Hero />

        {/* 3. Space Video loop and innovation information */}
        <SpaceVideo />

        {/* 4. Planet Grid displaying planet stats with HTML figure element */}
        <PlanetGrid planets={planets} loading={loading} error={error} />

        {/* 5. Planet reference database table */}
        <PlanetTable planets={planets} />

        {/* 6. Contact Transmission Terminal */}
        <ContactForm />
      </main>

      {/* 7. Footer showing copyright, team about, academy links */}
      <Footer />
    </div>
  );
}
