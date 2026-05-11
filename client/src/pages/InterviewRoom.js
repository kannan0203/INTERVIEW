import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { resultAPI } from '../services/api';
import InterviewCard from '../components/InterviewCard';
import Timer from '../components/Timer';
import { FiChevronLeft, FiChevronRight, FiCheck } from 'react-icons/fi';

const InterviewRoom = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { questions, interviewType, difficulty, company } = location.state || {};

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(120);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if no questions
  useEffect(() => {
    if (!questions || questions.length === 0) {
      navigate('/practice');
    }
  }, [questions, navigate]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleNextQuestion();
          return 120;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQuestion]);

  const handleAnswerChange = (value) => {
    setAnswers({
      ...answers,
      [currentQuestion]: value,
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(120);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setTimeLeft(120);
    }
  };

  const handleSubmit = async () => {
    if (!window.confirm('Are you sure you want to submit? You cannot change answers after submission.')) {
      return;
    }

    setIsSubmitting(true);
    try {
      const submissionData = {
        interviewType,
        difficulty,
        company,
        answers: questions.map((q, idx) => ({
          questionId: q._id,
          question: q.question,
          userAnswer: answers[idx] || '',
          expectedAnswer: q.expectedAnswer || '',
        })),
        timeSpent: (questions.length * 120) - timeLeft,
      };

      const res = await resultAPI.submitInterview(submissionData);
      navigate('/result/' + res.data.result._id);
    } catch (error) {
      console.error('Error submitting interview:', error);
      alert('Error submitting interview');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!questions) {
    return <div className="text-center py-20">Loading...</div>;
  }

  const question = questions[currentQuestion];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="font-semibold">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <Timer timeLeft={timeLeft} onTimeUp={handleNextQuestion} />
        </div>
        <div className="w-full bg-gray-300 rounded-full h-2">
          <div
            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Interview Card */}
      <InterviewCard
        question={question}
        answer={answers[currentQuestion] || ''}
        onAnswerChange={handleAnswerChange}
      />

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8 justify-between">
        <button
          onClick={handlePrevQuestion}
          disabled={currentQuestion === 0}
          className="flex items-center gap-2 px-6 py-3 bg-gray-500 text-white rounded-lg disabled:opacity-50"
        >
          <FiChevronLeft /> Previous
        </button>

        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            <FiCheck /> {isSubmitting ? 'Submitting...' : 'Submit Interview'}
          </button>
        ) : (
          <button
            onClick={handleNextQuestion}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Next <FiChevronRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default InterviewRoom;
