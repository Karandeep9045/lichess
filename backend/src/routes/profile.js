const express = require('express');
const router = express.Router();
const lichessService = require('../services/lichessService');

// GET /api/profile/:username - Get user profile
router.get('/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    if (!username || username.trim() === '') {
      return res.status(400).json({
        error: 'Username is required'
      });
    }

    const result = await lichessService.getUserProfile(username);
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      profile: result.data
    });

  } catch (error) {
    console.error('Profile route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET /api/profile/:username/games - Get user's recent games
router.get('/:username/games', async (req, res) => {
  try {
    const { username } = req.params;
    const { max = 10 } = req.query;
    
    if (!username || username.trim() === '') {
      return res.status(400).json({
        error: 'Username is required'
      });
    }

    const result = await lichessService.getUserGames(username, parseInt(max));
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      games: result.data
    });

  } catch (error) {
    console.error('User games route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET /api/profile/search/:query - Search for users
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    
    if (!query || query.trim() === '') {
      return res.status(400).json({
        error: 'Search query is required'
      });
    }

    const result = await lichessService.searchUsers(query);
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      users: result.data
    });

  } catch (error) {
    console.error('User search route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

module.exports = router;