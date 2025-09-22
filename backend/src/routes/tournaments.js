const express = require('express');
const router = express.Router();
const lichessService = require('../services/lichessService');

// GET /api/tournaments - Get current tournaments
router.get('/', async (req, res) => {
  try {
    const result = await lichessService.getCurrentTournaments();
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      tournaments: result.data,
      count: result.data.created ? result.data.created.length : 0
    });

  } catch (error) {
    console.error('Tournaments route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET /api/tournaments/:tournamentId - Get specific tournament details
router.get('/:tournamentId', async (req, res) => {
  try {
    const { tournamentId } = req.params;
    
    if (!tournamentId || tournamentId.trim() === '') {
      return res.status(400).json({
        error: 'Tournament ID is required'
      });
    }

    const result = await lichessService.getTournamentDetails(tournamentId);
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      tournament: result.data
    });

  } catch (error) {
    console.error('Tournament details route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

// GET /api/tournaments/:tournamentId/results - Get tournament results
router.get('/:tournamentId/results', async (req, res) => {
  try {
    const { tournamentId } = req.params;
    const { nb = 50 } = req.query;
    
    if (!tournamentId || tournamentId.trim() === '') {
      return res.status(400).json({
        error: 'Tournament ID is required'
      });
    }

    const result = await lichessService.getTournamentResults(tournamentId, parseInt(nb));
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      results: result.data,
      count: result.data ? result.data.length : 0
    });

  } catch (error) {
    console.error('Tournament results route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

module.exports = router;