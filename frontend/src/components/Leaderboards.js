import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const Leaderboards = () => {
  const [leaderboard, setLeaderboard] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedPerfType, setSelectedPerfType] = useState('blitz');
  const [numberOfPlayers, setNumberOfPlayers] = useState(50);

  const perfTypes = [
    { value: 'bullet', label: 'Bullet (1+0, 1+1)' },
    { value: 'blitz', label: 'Blitz (3+0, 3+2, 5+0)' },
    { value: 'rapid', label: 'Rapid (10+0, 15+10)' },
    { value: 'classical', label: 'Classical (30+0, 30+20)' },
    { value: 'ultraBullet', label: 'Ultra Bullet (15+0)' },
    { value: 'chess960', label: 'Chess960' },
    { value: 'crazyhouse', label: 'Crazyhouse' },
    { value: 'antichess', label: 'Antichess' },
    { value: 'atomic', label: 'Atomic' },
    { value: 'horde', label: 'Horde' },
    { value: 'kingOfTheHill', label: 'King of the Hill' },
    { value: 'racingKings', label: 'Racing Kings' },
    { value: 'threeCheck', label: 'Three-check' }
  ];

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async (perfType = selectedPerfType, nb = numberOfPlayers) => {
    setLoading(true);
    setError('');

    try {
      const response = await apiService.getLeaderboard(perfType, nb);
      
      if (response.success) {
        setLeaderboard(response.leaderboard);
      } else {
        setError(response.error || 'Failed to fetch leaderboard');
      }
    } catch (err) {
      setError('An error occurred while fetching the leaderboard. Please try again.');
      console.error('Leaderboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePerfTypeChange = (e) => {
    const newPerfType = e.target.value;
    setSelectedPerfType(newPerfType);
    fetchLeaderboard(newPerfType, numberOfPlayers);
  };

  const handleNumberChange = (e) => {
    const newNumber = parseInt(e.target.value);
    setNumberOfPlayers(newNumber);
    fetchLeaderboard(selectedPerfType, newNumber);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString();
  };

  const getRankColor = (rank) => {
    if (rank === 1) return '#FFD700'; // Gold
    if (rank === 2) return '#C0C0C0'; // Silver  
    if (rank === 3) return '#CD7F32'; // Bronze
    return '#3498db'; // Default blue
  };

  return (
    <div className="leaderboards">
      <div className="card">
        <h2>Lichess Leaderboards</h2>
        <p>Explore the top-rated players in various chess formats on Lichess.</p>
        
        <div className="leaderboard-controls">
          <div className="form-group">
            <label htmlFor="perfType">Game Type:</label>
            <select
              id="perfType"
              value={selectedPerfType}
              onChange={handlePerfTypeChange}
              disabled={loading}
            >
              {perfTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="numberOfPlayers">Number of Players:</label>
            <select
              id="numberOfPlayers"
              value={numberOfPlayers}
              onChange={handleNumberChange}
              disabled={loading}
            >
              <option value={25}>Top 25</option>
              <option value={50}>Top 50</option>
              <option value={100}>Top 100</option>
              <option value={200}>Top 200</option>
            </select>
          </div>
          
          <button 
            onClick={() => fetchLeaderboard(selectedPerfType, numberOfPlayers)}
            className="btn btn-secondary"
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          Loading leaderboard data...
        </div>
      )}

      {leaderboard && leaderboard.users && (
        <div className="card">
          <h3>
            {perfTypes.find(p => p.value === selectedPerfType)?.label} Leaderboard
            <span style={{ marginLeft: '1rem', fontSize: '0.9rem', color: '#666', fontWeight: 'normal' }}>
              ({leaderboard.users.length} players)
            </span>
          </h3>
          
          <div className="table-container" style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Player</th>
                  <th>Rating</th>
                  <th>Games</th>
                  <th>Win Rate</th>
                  <th>Last Seen</th>
                  <th>Country</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.users.map((user, index) => {
                  const rank = index + 1;
                  const winRate = user.count && user.count.all > 0 
                    ? ((user.count.win / user.count.all) * 100).toFixed(1)
                    : 'N/A';
                  
                  return (
                    <tr key={user.id} style={{ 
                      backgroundColor: rank <= 3 ? `${getRankColor(rank)}15` : 'transparent'
                    }}>
                      <td>
                        <span 
                          className="rank" 
                          style={{ 
                            color: getRankColor(rank),
                            fontSize: rank <= 3 ? '1.2rem' : '1rem',
                            fontWeight: rank <= 3 ? 'bold' : 'normal'
                          }}
                        >
                          #{rank}
                          {rank === 1 && ' 🥇'}
                          {rank === 2 && ' 🥈'}
                          {rank === 3 && ' 🥉'}
                        </span>
                      </td>
                      <td>
                        <div>
                          <strong>{user.username}</strong>
                          {user.title && (
                            <span style={{ 
                              marginLeft: '0.5rem', 
                              backgroundColor: '#3498db', 
                              color: 'white', 
                              padding: '0.1rem 0.3rem', 
                              borderRadius: '3px', 
                              fontSize: '0.7rem',
                              fontWeight: 'bold'
                            }}>
                              {user.title}
                            </span>
                          )}
                          {user.patron && (
                            <span style={{ marginLeft: '0.5rem' }}>💎</span>
                          )}
                        </div>
                        {user.profile?.firstName && user.profile?.lastName && (
                          <small style={{ color: '#666' }}>
                            {user.profile.firstName} {user.profile.lastName}
                          </small>
                        )}
                      </td>
                      <td>
                        <span className="rating" style={{ fontSize: '1.1rem' }}>
                          {user.perfs?.[selectedPerfType]?.rating || 'N/A'}
                        </span>
                        {user.perfs?.[selectedPerfType]?.rd && (
                          <div style={{ fontSize: '0.8rem', color: '#666' }}>
                            ±{user.perfs[selectedPerfType].rd}
                          </div>
                        )}
                      </td>
                      <td>{user.count?.all || 0}</td>
                      <td>
                        <span style={{ 
                          color: parseFloat(winRate) >= 60 ? '#27ae60' : 
                                parseFloat(winRate) >= 40 ? '#f39c12' : '#e74c3c'
                        }}>
                          {winRate}%
                        </span>
                      </td>
                      <td>{formatDate(user.seenAt)}</td>
                      <td>
                        {user.profile?.country && (
                          <span>
                            {user.profile.country}
                            {user.profile.flag && ` ${user.profile.flag}`}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {leaderboard && leaderboard.users && leaderboard.users.length === 0 && (
        <div className="card">
          <p>No players found for this leaderboard.</p>
        </div>
      )}
    </div>
  );
};

export default Leaderboards;