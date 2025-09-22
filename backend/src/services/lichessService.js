const axios = require('axios');

class LichessService {
  constructor() {
    this.baseURL = 'https://lichess.org/api';
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Lichess-MERN-App/1.0.0'
      }
    });
  }

  // Get user profile information
  async getUserProfile(username) {
    try {
      const response = await this.axiosInstance.get(`/user/${username}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error fetching user profile for ${username}:`, error.message);
      
      if (error.response?.status === 404) {
        return {
          success: false,
          error: 'User not found',
          statusCode: 404
        };
      }
      
      return {
        success: false,
        error: 'Failed to fetch user profile',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get user's recent games
  async getUserGames(username, max = 10) {
    try {
      const response = await this.axiosInstance.get(`/games/user/${username}`, {
        params: {
          max: max,
          format: 'json'
        }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error fetching games for ${username}:`, error.message);
      return {
        success: false,
        error: 'Failed to fetch user games',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get leaderboards
  async getLeaderboard(perfType = 'blitz', nb = 200) {
    try {
      const response = await this.axiosInstance.get(`/leaderboard/${perfType}`, {
        params: { nb }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error fetching ${perfType} leaderboard:`, error.message);
      return {
        success: false,
        error: `Failed to fetch ${perfType} leaderboard`,
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get top 10 players
  async getTop10() {
    try {
      const response = await this.axiosInstance.get('/player/top/10/bullet');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Error fetching top 10 players:', error.message);
      return {
        success: false,
        error: 'Failed to fetch top 10 players',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get current tournaments
  async getCurrentTournaments() {
    try {
      const response = await this.axiosInstance.get('/tournament');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Error fetching current tournaments:', error.message);
      return {
        success: false,
        error: 'Failed to fetch current tournaments',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get tournament details
  async getTournamentDetails(tournamentId) {
    try {
      const response = await this.axiosInstance.get(`/tournament/${tournamentId}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error fetching tournament ${tournamentId}:`, error.message);
      
      if (error.response?.status === 404) {
        return {
          success: false,
          error: 'Tournament not found',
          statusCode: 404
        };
      }
      
      return {
        success: false,
        error: 'Failed to fetch tournament details',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Get tournament results/standings
  async getTournamentResults(tournamentId, nb = 100) {
    try {
      const response = await this.axiosInstance.get(`/tournament/${tournamentId}/results`, {
        params: { nb }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error fetching tournament results for ${tournamentId}:`, error.message);
      return {
        success: false,
        error: 'Failed to fetch tournament results',
        statusCode: error.response?.status || 500
      };
    }
  }

  // Search users
  async searchUsers(query) {
    try {
      const response = await this.axiosInstance.get('/player/autocomplete', {
        params: { term: query }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error(`Error searching users with query ${query}:`, error.message);
      return {
        success: false,
        error: 'Failed to search users',
        statusCode: error.response?.status || 500
      };
    }
  }
}

module.exports = new LichessService();