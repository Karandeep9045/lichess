import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiService } from '../services/api';

const Profile = () => {
  const { username: urlUsername } = useParams();
  const navigate = useNavigate();
  
  const [username, setUsername] = useState(urlUsername || '');
  const [profile, setProfile] = useState(null);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  // Load profile if username is in URL
  useEffect(() => {
    if (urlUsername) {
      setUsername(urlUsername);
      handleSearch(urlUsername);
    }
  }, [urlUsername]);

  const handleSearch = async (searchUsername = username) => {
    if (!searchUsername.trim()) {
      setError('Please enter a username');
      return;
    }

    setLoading(true);
    setError('');
    setProfile(null);
    setGames([]);

    try {
      // Get user profile
      const profileResponse = await apiService.getUserProfile(searchUsername);
      
      if (profileResponse.success) {
        setProfile(profileResponse.profile);
        
        // Update URL without page reload
        if (searchUsername !== urlUsername) {
          navigate(`/profile/${searchUsername}`, { replace: true });
        }

        // Get user's recent games
        try {
          const gamesResponse = await apiService.getUserGames(searchUsername, 5);
          if (gamesResponse.success) {
            setGames(gamesResponse.games || []);
          }
        } catch (gamesError) {
          console.warn('Could not fetch user games:', gamesError);
        }
      }
    } catch (err) {
      if (err.response?.status === 404) {
        setError('User not found. Please check the username and try again.');
      } else {
        setError('An error occurred while fetching the profile. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleUsernameChange = async (e) => {
    const value = e.target.value;
    setUsername(value);

    // Search for suggestions if username has at least 3 characters
    if (value.length >= 3) {
      try {
        const response = await apiService.searchUsers(value);
        if (response.success && response.users) {
          setSearchSuggestions(response.users.slice(0, 5));
        }
      } catch (err) {
        console.warn('Could not fetch search suggestions:', err);
      }
    } else {
      setSearchSuggestions([]);
    }
  };

  const selectSuggestion = (suggestionUsername) => {
    setUsername(suggestionUsername);
    setSearchSuggestions([]);
    handleSearch(suggestionUsername);
  };

  const formatRating = (perfData) => {
    if (!perfData) return 'Unrated';
    return `${perfData.rating} (±${perfData.rd})`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="profile">
      <div className="card">
        <h2>Lichess User Profile</h2>
        
        <div className="form-group" style={{ position: 'relative' }}>
          <label htmlFor="username">Enter Lichess Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={handleUsernameChange}
            placeholder="e.g., DrNykterstein, Hikaru"
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          
          {searchSuggestions.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'white',
              border: '1px solid #ddd',
              borderTop: 'none',
              borderRadius: '0 0 4px 4px',
              zIndex: 1000,
              maxHeight: '200px',
              overflowY: 'auto'
            }}>
              {searchSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => selectSuggestion(suggestion)}
                  style={{
                    padding: '0.5rem 0.75rem',
                    cursor: 'pointer',
                    borderBottom: index < searchSuggestions.length - 1 ? '1px solid #eee' : 'none'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                >
                  {suggestion}
                </div>
              ))}
            </div>
          )}
        </div>
        
        <button 
          onClick={() => handleSearch()} 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search Profile'}
        </button>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          Loading profile information...
        </div>
      )}

      {profile && (
        <>
          <div className="card">
            <div className="profile-header">
              <div className="profile-avatar">
                {profile.username ? profile.username.charAt(0).toUpperCase() : '?'}
              </div>
              <div className="profile-info">
                <h2>{profile.username}</h2>
                {profile.profile?.firstName && profile.profile?.lastName && (
                  <p><strong>Name:</strong> {profile.profile.firstName} {profile.profile.lastName}</p>
                )}
                {profile.profile?.country && (
                  <p><strong>Country:</strong> {profile.profile.country}</p>
                )}
                <p><strong>Member since:</strong> {formatDate(profile.createdAt)}</p>
                <p><strong>Last seen:</strong> {formatDate(profile.seenAt)}</p>
                {profile.profile?.bio && (
                  <p><strong>Bio:</strong> {profile.profile.bio}</p>
                )}
              </div>
            </div>

            <div className="profile-stats">
              {profile.perfs && Object.entries(profile.perfs).map(([perfType, perfData]) => (
                <div key={perfType} className="stat-card">
                  <h4>{perfType.charAt(0).toUpperCase() + perfType.slice(1)}</h4>
                  <div className="value">{formatRating(perfData)}</div>
                  {perfData.games && (
                    <small>{perfData.games} games</small>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
              <div className="stat-card">
                <h4>Play Time</h4>
                <div className="value">
                  {profile.playTime ? `${Math.round(profile.playTime.total / 3600)}h` : 'N/A'}
                </div>
              </div>
              
              {profile.count && (
                <>
                  <div className="stat-card">
                    <h4>Total Games</h4>
                    <div className="value">{profile.count.all || 0}</div>
                  </div>
                  
                  <div className="stat-card">
                    <h4>Wins</h4>
                    <div className="value">{profile.count.win || 0}</div>
                  </div>
                  
                  <div className="stat-card">
                    <h4>Losses</h4>
                    <div className="value">{profile.count.loss || 0}</div>
                  </div>
                  
                  <div className="stat-card">
                    <h4>Draws</h4>
                    <div className="value">{profile.count.draw || 0}</div>
                  </div>
                </>
              )}
            </div>
          </div>

          {games.length > 0 && (
            <div className="card">
              <h3>Recent Games</h3>
              <div className="table-container" style={{ overflowX: 'auto' }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Opponent</th>
                      <th>Result</th>
                      <th>Opening</th>
                      <th>Time Control</th>
                    </tr>
                  </thead>
                  <tbody>
                    {games.slice(0, 5).map((game, index) => (
                      <tr key={index}>
                        <td>{formatDate(game.lastMoveAt || game.createdAt)}</td>
                        <td>
                          {game.players?.white?.user?.id === profile.id ? 
                            game.players?.black?.user?.name || 'Anonymous' : 
                            game.players?.white?.user?.name || 'Anonymous'
                          }
                        </td>
                        <td>
                          <span style={{ 
                            color: game.winner === 'white' ? 
                              (game.players?.white?.user?.id === profile.id ? '#27ae60' : '#e74c3c') :
                              game.winner === 'black' ?
                              (game.players?.black?.user?.id === profile.id ? '#27ae60' : '#e74c3c') :
                              '#f39c12'
                          }}>
                            {game.status === 'draw' ? 'Draw' : 
                             game.winner === 'white' ? 
                               (game.players?.white?.user?.id === profile.id ? 'Won' : 'Lost') :
                               (game.players?.black?.user?.id === profile.id ? 'Won' : 'Lost')
                            }
                          </span>
                        </td>
                        <td>{game.opening?.name || 'Unknown'}</td>
                        <td>{game.clock ? `${game.clock.initial / 60}+${game.clock.increment}` : game.speed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Profile;