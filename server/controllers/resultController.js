const Result = require('../models/Result');
const User = require('../models/User');
const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

const resultController = {
  // Submit interview result and get AI feedback
  submitInterview: async (req, res, next) => {
    try {
      const { interviewType, difficulty, company, answers, timeSpent } = req.body;
      const userId = req.userId;

      let totalScore = 0;
      let answeredQuestions = 0;
      const processedAnswers = [];

      // Calculate score and get AI feedback for each answer
      for (const answer of answers) {
        const userAnswer = answer.userAnswer || 'No answer provided';
        answeredQuestions++;

        // Get AI feedback
        const feedback = await getAIFeedback(
          answer.question,
          userAnswer,
          answer.expectedAnswer
        );

        const questionScore = Math.round(feedback.score);
        totalScore += questionScore;

        processedAnswers.push({
          questionId: answer.questionId,
          question: answer.question,
          userAnswer,
          expectedAnswer: answer.expectedAnswer,
          feedback: feedback.feedback,
          grammarFeedback: feedback.grammarFeedback,
          score: questionScore,
        });
      }

      // Calculate average score
      const score = Math.round(totalScore / answeredQuestions);
      const accuracy = Math.round((score / 100) * 100);

      // Generate overall feedback
      const overallFeedback = await getOverallFeedback(
        processedAnswers,
        interviewType,
        score
      );

      // Create result document
      const result = new Result({
        userId,
        interviewType,
        difficulty,
        company,
        score,
        totalQuestions: answers.length,
        answeredQuestions,
        accuracy,
        timeSpent,
        feedback: overallFeedback,
        answers: processedAnswers,
        grammarScore: Math.round(
          processedAnswers.reduce((sum, a) => sum + (a.grammarFeedback?.score || 0), 0) /
            processedAnswers.length
        ),
        communicationScore: score,
        completenessScore: accuracy,
      });

      await result.save();

      // Update user stats
      const user = await User.findById(userId);
      user.totalScore += score;
      user.totalInterviews += 1;
      user.averageScore = Math.round(user.totalScore / user.totalInterviews);
      await user.save();

      res.status(201).json({
        message: 'Interview submitted successfully',
        result,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get user's interview results
  getUserResults: async (req, res, next) => {
    try {
      const userId = req.userId;
      const { interviewType, limit = 10, skip = 0 } = req.query;

      const filter = { userId };
      if (interviewType) filter.interviewType = interviewType;

      const results = await Result.find(filter)
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(parseInt(skip));

      const total = await Result.countDocuments(filter);

      res.json({ results, total });
    } catch (error) {
      next(error);
    }
  },

  // Get single result
  getResultById: async (req, res, next) => {
    try {
      const result = await Result.findById(req.params.id).populate('userId', 'name email');
      if (!result) {
        return res.status(404).json({ message: 'Result not found' });
      }
      res.json({ result });
    } catch (error) {
      next(error);
    }
  },

  // Get leaderboard
  getLeaderboard: async (req, res, next) => {
    try {
      const { limit = 20 } = req.query;

      const leaderboard = await User.aggregate([
        {
          $project: {
            name: 1,
            email: 1,
            totalScore: 1,
            totalInterviews: 1,
            averageScore: 1,
            profilePicture: 1,
          },
        },
        { $sort: { totalScore: -1 } },
        { $limit: parseInt(limit) },
        {
          $project: {
            name: 1,
            email: 1,
            totalScore: 1,
            totalInterviews: 1,
            averageScore: 1,
            profilePicture: 1,
            rank: { $add: [{ $indexOfArray: ['$_id', '$_id'] }, 1] },
          },
        },
      ]);

      res.json({ leaderboard });
    } catch (error) {
      next(error);
    }
  },

  // Get user analytics
  getUserAnalytics: async (req, res, next) => {
    try {
      const userId = req.userId;

      const results = await Result.find({ userId });
      const user = await User.findById(userId);

      if (results.length === 0) {
        return res.json({
          totalInterviews: 0,
          averageScore: 0,
          bestScore: 0,
          weakAreas: [],
          categoryWisePerformance: {},
        });
      }

      const categoryWisePerformance = {};
      let bestScore = 0;

      results.forEach((result) => {
        if (result.score > bestScore) bestScore = result.score;
        if (!categoryWisePerformance[result.interviewType]) {
          categoryWisePerformance[result.interviewType] = {
            count: 0,
            totalScore: 0,
            averageScore: 0,
          };
        }
        categoryWisePerformance[result.interviewType].count += 1;
        categoryWisePerformance[result.interviewType].totalScore += result.score;
        categoryWisePerformance[result.interviewType].averageScore = Math.round(
          categoryWisePerformance[result.interviewType].totalScore /
            categoryWisePerformance[result.interviewType].count
        );
      });

      res.json({
        totalInterviews: user.totalInterviews,
        averageScore: user.averageScore,
        bestScore,
        categoryWisePerformance,
      });
    } catch (error) {
      next(error);
    }
  },
};

// AI Feedback functions
async function getAIFeedback(question, userAnswer, expectedAnswer) {
  try {
    const prompt = `
You are an expert interview evaluator. Evaluate the following interview answer:

Question: ${question}
User's Answer: ${userAnswer}
Expected/Model Answer: ${expectedAnswer}

Provide:
1. A score from 0-100
2. Constructive feedback (2-3 sentences)
3. Grammar feedback

Format your response as JSON:
{
  "score": number,
  "feedback": "string",
  "grammarFeedback": {
    "score": number,
    "suggestions": "string"
  }
}`;

    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 300,
    });

    const content = response.data.choices[0].message.content;
    const feedback = JSON.parse(content);

    return {
      score: feedback.score || 50,
      feedback: feedback.feedback || 'Good attempt',
      grammarFeedback: feedback.grammarFeedback || { score: 80, suggestions: 'Well written' },
    };
  } catch (error) {
    console.error('AI Feedback Error:', error);
    return {
      score: 50,
      feedback: 'Unable to generate feedback',
      grammarFeedback: { score: 50, suggestions: '' },
    };
  }
}

async function getOverallFeedback(answers, interviewType, score) {
  try {
    const answersText = answers.map((a) => `Q: ${a.question}\nA: ${a.userAnswer}`).join('\n\n');

    const prompt = `
Based on the following ${interviewType} interview responses with a score of ${score}/100:

${answersText}

Provide a brief overall feedback summary (2-3 sentences) highlighting strengths and areas for improvement.`;

    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 200,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Overall Feedback Error:', error);
    return 'Thank you for taking this interview. Review your answers to improve further.';
  }
}

module.exports = resultController;
