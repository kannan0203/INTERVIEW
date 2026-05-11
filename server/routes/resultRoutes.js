const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const authMiddleware = require('../middleware/auth');

// Protected routes
router.post('/submit', authMiddleware, resultController.submitInterview);
router.get('/user-results', authMiddleware, resultController.getUserResults);
router.get('/analytics', authMiddleware, resultController.getUserAnalytics);
router.get('/leaderboard', resultController.getLeaderboard);
router.get('/:id', resultController.getResultById);

module.exports = router;
