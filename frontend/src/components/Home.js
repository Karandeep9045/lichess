import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="card">
        <h1>Welcome to Lichess </h1>
        <p>
          This application allows you to interact with the Lichess.org API to explore 
          chess players, leaderboards, and tournaments. Use the navigation above to get started!
        </p>
      </div>

      <div className="card">
        <h2>Features</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
          <div className="feature-card" style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            <h3>👤 User Profiles</h3>
            <p>Search for any Lichess user and view their profile information, ratings, and recent games.</p>
            <Link to="/profile" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Profiles
            </Link>
          </div>
          
          <div className="feature-card" style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            <h3>🏆 Leaderboards</h3>
            <p>Explore various chess leaderboards including Blitz, Bullet, Rapid, and other game variants.</p>
            <Link to="/leaderboards" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Leaderboards
            </Link>
          </div>
          
          <div className="feature-card" style={{ padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
            <h3>🎯 Tournaments</h3>
            <p>Discover ongoing and upcoming tournaments, view details and results.</p>
            <Link to="/tournaments" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Tournaments
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;