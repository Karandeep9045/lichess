import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const Tournaments = () => {
  const [tournaments, setTournaments] = useState(null);
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [tournamentResults, setTournamentResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list', 'details', 'results'

  useEffect(() => {
    fetchTournaments();
  }, []);

  const fetchTournaments = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await apiService.getCurrentTournaments();
      
      if (response.success) {
        setTournaments(response.tournaments);
      } else {
        setError(response.error || 'Failed to fetch tournaments');
      }
    } catch (err) {
      setError('An error occurred while fetching tournaments. Please try again.');
      console.error('Tournaments error:', err);
    } finally {
      setLoading(false);
    }
  };

  const viewTournamentDetails = async (tournamentId) => {
    setLoading(true);
    setError('');

    try {
      const response = await apiService.getTournamentDetails(tournamentId);
      
      if (response.success) {
        setSelectedTournament(response.tournament);
        setViewMode('details');
      } else {
        setError(response.error || 'Failed to fetch tournament details');
      }
    } catch (err) {
      setError('An error occurred while fetching tournament details. Please try again.');
      console.error('Tournament details error:', err);
    } finally {
      setLoading(false);
    }
  };

  const viewTournamentResults = async (tournamentId) => {
    setLoading(true);
    setError('');

    try {
      const response = await apiService.getTournamentResults(tournamentId);
      
      if (response.success) {
        setTournamentResults(response.results);
        setViewMode('results');
      } else {
        setError(response.error || 'Failed to fetch tournament results');
      }
    } catch (err) {
      setError('An error occurred while fetching tournament results. Please try again.');
      console.error('Tournament results error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString();
  };

  const formatDuration = (seconds) => {
    if (!seconds) return 'N/A';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      created: 'status-created',
      started: 'status-started',
      finished: 'status-finished'
    };
    
    return (
      <span className={`tournament-status ${statusClasses[status] || 'status-created'}`}>
        {status}
      </span>
    );
  };

  const backToList = () => {
    setViewMode('list');
    setSelectedTournament(null);
    setTournamentResults(null);
    setError('');
  };

  if (viewMode === 'details' && selectedTournament) {
    return (
      <div className="tournaments">
        <div className="card">
          <button onClick={backToList} className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
            ← Back to Tournaments
          </button>
          
          <h2>{selectedTournament.fullName || selectedTournament.name}</h2>
          {getStatusBadge(selectedTournament.status)}
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
            <div className="stat-card">
              <h4>Players</h4>
              <div className="value">{selectedTournament.nbPlayers || 0}</div>
            </div>
            
            <div className="stat-card">
              <h4>Duration</h4>
              <div className="value">{formatDuration(selectedTournament.minutes * 60)}</div>
            </div>
            
            <div className="stat-card">
              <h4>Time Control</h4>
              <div className="value">
                {selectedTournament.clock ? 
                  `${selectedTournament.clock.limit / 60}+${selectedTournament.clock.increment}` : 
                  'N/A'
                }
              </div>
            </div>
            
            <div className="stat-card">
              <h4>Variant</h4>
              <div className="value">{selectedTournament.variant?.name || 'Standard'}</div>
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3>Tournament Information</h3>
            <table className="table">
              <tbody>
                <tr>
                  <td><strong>Created:</strong></td>
                  <td>{formatDate(selectedTournament.createdAt)}</td>
                </tr>
                <tr>
                  <td><strong>Starts:</strong></td>
                  <td>{formatDate(selectedTournament.startsAt)}</td>
                </tr>
                {selectedTournament.finishesAt && (
                  <tr>
                    <td><strong>Finishes:</strong></td>
                    <td>{formatDate(selectedTournament.finishesAt)}</td>
                  </tr>
                )}
                <tr>
                  <td><strong>Created By:</strong></td>
                  <td>{selectedTournament.createdBy || 'Lichess'}</td>
                </tr>
                {selectedTournament.description && (
                  <tr>
                    <td><strong>Description:</strong></td>
                    <td>{selectedTournament.description}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {selectedTournament.status === 'finished' && (
            <button 
              onClick={() => viewTournamentResults(selectedTournament.id)}
              className="btn btn-primary"
              style={{ marginTop: '1rem' }}
            >
              View Results
            </button>
          )}
        </div>

        {loading && (
          <div className="loading">
            Loading tournament details...
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}
      </div>
    );
  }

  if (viewMode === 'results' && tournamentResults) {
    return (
      <div className="tournaments">
        <div className="card">
          <button onClick={backToList} className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
            ← Back to Tournaments
          </button>
          
          <h2>Tournament Results</h2>
          <p>Final standings for the tournament</p>

          <div className="table-container" style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Player</th>
                  <th>Score</th>
                  <th>Rating</th>
                  <th>Performance</th>
                </tr>
              </thead>
              <tbody>
                {tournamentResults.map((result, index) => (
                  <tr key={result.username || index}>
                    <td>
                      <span className="rank">#{result.rank || index + 1}</span>
                    </td>
                    <td>
                      <strong>{result.username}</strong>
                      {result.title && (
                        <span style={{ 
                          marginLeft: '0.5rem', 
                          backgroundColor: '#3498db', 
                          color: 'white', 
                          padding: '0.1rem 0.3rem', 
                          borderRadius: '3px', 
                          fontSize: '0.7rem' 
                        }}>
                          {result.title}
                        </span>
                      )}
                    </td>
                    <td>{result.score || 0}</td>
                    <td>{result.rating || 'N/A'}</td>
                    <td>{result.performance || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {loading && (
          <div className="loading">
            Loading tournament results...
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="tournaments">
      <div className="card">
        <h2>Lichess Tournaments</h2>
        <p>Discover ongoing and upcoming tournaments on Lichess.</p>
        
        <button 
          onClick={fetchTournaments}
          className="btn btn-secondary"
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh Tournaments'}
        </button>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          Loading tournament information...
        </div>
      )}

      {tournaments && (
        <>
          {tournaments.created && tournaments.created.length > 0 && (
            <div className="card">
              <h3>Created Tournaments ({tournaments.created.length})</h3>
              <div className="tournament-grid">
                {tournaments.created.map((tournament) => (
                  <div key={tournament.id} className="tournament-card card">
                    <h4>{tournament.fullName || tournament.name}</h4>
                    {getStatusBadge(tournament.status)}
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Players:</strong> {tournament.nbPlayers || 0}
                    </p>
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Starts:</strong> {formatDate(tournament.startsAt)}
                    </p>
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Duration:</strong> {formatDuration(tournament.minutes * 60)}
                    </p>

                    {tournament.clock && (
                      <p style={{ margin: '0.5rem 0', color: '#666' }}>
                        <strong>Time Control:</strong> {tournament.clock.limit / 60}+{tournament.clock.increment}
                      </p>
                    )}

                    <button 
                      onClick={() => viewTournamentDetails(tournament.id)}
                      className="btn btn-primary"
                      style={{ marginTop: '1rem' }}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tournaments.started && tournaments.started.length > 0 && (
            <div className="card">
              <h3>Started Tournaments ({tournaments.started.length})</h3>
              <div className="tournament-grid">
                {tournaments.started.map((tournament) => (
                  <div key={tournament.id} className="tournament-card card">
                    <h4>{tournament.fullName || tournament.name}</h4>
                    {getStatusBadge(tournament.status)}
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Players:</strong> {tournament.nbPlayers || 0}
                    </p>
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Started:</strong> {formatDate(tournament.startsAt)}
                    </p>

                    {tournament.clock && (
                      <p style={{ margin: '0.5rem 0', color: '#666' }}>
                        <strong>Time Control:</strong> {tournament.clock.limit / 60}+{tournament.clock.increment}
                      </p>
                    )}

                    <button 
                      onClick={() => viewTournamentDetails(tournament.id)}
                      className="btn btn-primary"
                      style={{ marginTop: '1rem' }}
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tournaments.finished && tournaments.finished.length > 0 && (
            <div className="card">
              <h3>Recent Finished Tournaments ({tournaments.finished.length})</h3>
              <div className="tournament-grid">
                {tournaments.finished.slice(0, 6).map((tournament) => (
                  <div key={tournament.id} className="tournament-card card">
                    <h4>{tournament.fullName || tournament.name}</h4>
                    {getStatusBadge(tournament.status)}
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Players:</strong> {tournament.nbPlayers || 0}
                    </p>
                    
                    <p style={{ margin: '0.5rem 0', color: '#666' }}>
                      <strong>Finished:</strong> {formatDate(tournament.finishesAt)}
                    </p>

                    {tournament.winner && (
                      <p style={{ margin: '0.5rem 0', color: '#27ae60' }}>
                        <strong>Winner:</strong> {tournament.winner.name}
                      </p>
                    )}

                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                      <button 
                        onClick={() => viewTournamentDetails(tournament.id)}
                        className="btn btn-secondary"
                        style={{ flex: 1 }}
                      >
                        Details
                      </button>
                      <button 
                        onClick={() => viewTournamentResults(tournament.id)}
                        className="btn btn-primary"
                        style={{ flex: 1 }}
                      >
                        Results
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(!tournaments.created || tournaments.created.length === 0) &&
           (!tournaments.started || tournaments.started.length === 0) &&
           (!tournaments.finished || tournaments.finished.length === 0) && (
            <div className="card">
              <p>No tournaments found at this time.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Tournaments;