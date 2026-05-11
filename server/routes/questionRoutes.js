const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');
const authMiddleware = require('../middleware/auth');

// Public routes
router.get('/', questionController.getQuestions);
router.get('/random', questionController.getRandomQuestions);
router.get('/categories', questionController.getCategories);
router.get('/companies', questionController.getCompanies);
router.get('/:id', questionController.getQuestionById);

// Admin routes (protected)
router.post('/', authMiddleware, questionController.createQuestion);

module.exports = router;
