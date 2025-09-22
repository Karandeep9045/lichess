import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-domain.com/api' 
  : 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Profile endpoints
  getUserProfile: async (username) => {
    const response = await api.get(`/profile/${username}`);
    return response.data;
  },

  getUserGames: async (username, max = 10) => {
    const response = await api.get(`/profile/${username}/games?max=${max}`);
    return response.data;
  },

  searchUsers: async (query) => {
    const response = await api.get(`/profile/search/${query}`);
    return response.data;
  },

  // Leaderboard endpoints
  getLeaderboard: async (perfType = 'blitz', nb = 100) => {
    const response = await api.get(`/leaderboards/${perfType}?nb=${nb}`);
    return response.data;
  },

  getTop10: async () => {
    const response = await api.get('/leaderboards/top/10');
    return response.data;
  },

  // Tournament endpoints
  getCurrentTournaments: async () => {
    const response = await api.get('/tournaments');
    return response.data;
  },

  getTournamentDetails: async (tournamentId) => {
    const response = await api.get(`/tournaments/${tournamentId}`);
    return response.data;
  },

  getTournamentResults: async (tournamentId, nb = 50) => {
    const response = await api.get(`/tournaments/${tournamentId}/results?nb=${nb}`);
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};

export default apiService;