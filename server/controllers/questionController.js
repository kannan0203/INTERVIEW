const Question = require('../models/Question');

const questionController = {
  // Get all questions with filters
  getQuestions: async (req, res, next) => {
    try {
      const { category, difficulty, company, limit = 10 } = req.query;

      const filter = {};
      if (category) filter.category = category;
      if (difficulty) filter.difficulty = difficulty;
      if (company && company !== 'General') filter.company = company;

      const questions = await Question.find(filter).limit(parseInt(limit));
      res.json({ questions, total: questions.length });
    } catch (error) {
      next(error);
    }
  },

  // Get random questions
  getRandomQuestions: async (req, res, next) => {
    try {
      const { category, difficulty, count = 5 } = req.query;

      const filter = {};
      if (category) filter.category = category;
      if (difficulty) filter.difficulty = difficulty;

      const questions = await Question.aggregate([
        { $match: filter },
        { $sample: { size: parseInt(count) } },
      ]);

      res.json({ questions });
    } catch (error) {
      next(error);
    }
  },

  // Get single question by ID
  getQuestionById: async (req, res, next) => {
    try {
      const question = await Question.findById(req.params.id);
      if (!question) {
        return res.status(404).json({ message: 'Question not found' });
      }
      res.json({ question });
    } catch (error) {
      next(error);
    }
  },

  // Create question (admin only)
  createQuestion: async (req, res, next) => {
    try {
      const { category, difficulty, company, question, expectedAnswer, hints, timeLimit } = req.body;

      const newQuestion = new Question({
        category,
        difficulty,
        company,
        question,
        expectedAnswer,
        hints,
        timeLimit,
      });

      await newQuestion.save();
      res.status(201).json({ message: 'Question created', question: newQuestion });
    } catch (error) {
      next(error);
    }
  },

  // Get categories
  getCategories: async (req, res, next) => {
    try {
      const categories = await Question.distinct('category');
      res.json({ categories });
    } catch (error) {
      next(error);
    }
  },

  // Get companies
  getCompanies: async (req, res, next) => {
    try {
      const companies = await Question.distinct('company');
      res.json({ companies });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = questionController;
