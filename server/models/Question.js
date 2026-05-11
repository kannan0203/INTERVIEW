const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      enum: ['HR', 'Technical', 'Aptitude'],
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    company: {
      type: String,
      default: 'General',
    },
    question: {
      type: String,
      required: true,
    },
    hints: {
      type: [String],
      default: [],
    },
    expectedAnswer: {
      type: String,
      default: '',
    },
    timeLimit: {
      type: Number,
      default: 120, // in seconds
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
