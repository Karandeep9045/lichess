const express = require('express');
const router = express.Router();
const lichessService = require('../services/lichessService');

router.get('/', async (req, res) => {
  try {
    const { perfType = 'blitz', nb = 100 } = req.query;
    
    const result = await lichessService.getLeaderboard(perfType, parseInt(nb));
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      leaderboard: result.data,
      perfType: perfType,
      count: result.data.users ? result.data.users.length : 0
    });

  } catch (error) {
    console.error('Leaderboard route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

router.get('/:perfType', async (req, res) => {
  try {
    const { perfType } = req.params;
    const { nb = 100 } = req.query;
    
    const validPerfTypes = [
      'bullet', 'blitz', 'rapid', 'classical', 'ultraBullet',
      'chess960', 'crazyhouse', 'antichess', 'atomic', 'horde',
      'kingOfTheHill', 'racingKings', 'threeCheck'
    ];

    if (!validPerfTypes.includes(perfType)) {
      return res.status(400).json({
        error: 'Invalid performance type',
        validTypes: validPerfTypes
      });
    }

    const result = await lichessService.getLeaderboard(perfType, parseInt(nb));
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      leaderboard: result.data,
      perfType: perfType,
      count: result.data.users ? result.data.users.length : 0
    });

  } catch (error) {
    console.error('Specific leaderboard route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

router.get('/top/10', async (req, res) => {
  try {
    const result = await lichessService.getTop10();
    
    if (!result.success) {
      return res.status(result.statusCode || 500).json({
        error: result.error
      });
    }

    res.json({
      success: true,
      top10: result.data
    });

  } catch (error) {
    console.error('Top 10 route error:', error);
    res.status(500).json({
      error: 'Internal server error'
    });
  }
});

module.exports = router;