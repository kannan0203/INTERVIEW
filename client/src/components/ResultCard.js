import React from 'react';
import { FiCheckCircle, FiXCircle, FiEdit } from 'react-icons/fi';

const ResultCard = ({ result, onRetake }) => {
  return (
    <div className="card animate-fade-in">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold">Overall Score</p>
          <p className="text-3xl font-bold text-purple-600">{result.score}%</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold">Accuracy</p>
          <p className="text-3xl font-bold text-blue-600">{result.accuracy}%</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold">Grammar Score</p>
          <p className="text-3xl font-bold text-green-600">{result.grammarScore}%</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm font-semibold">Communication</p>
          <p className="text-3xl font-bold text-orange-600">{result.communicationScore}%</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3">Feedback</h3>
        <p className="text-gray-700 leading-relaxed">{result.feedback}</p>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold mb-3">Question-wise Feedback</h3>
        <div className="space-y-4">
          {result.answers?.map((answer, idx) => (
            <div key={idx} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <p className="font-semibold text-lg">{answer.question}</p>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${answer.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {answer.score}%
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2"><strong>Your Answer:</strong> {answer.userAnswer}</p>
              <p className="text-sm text-gray-600 mb-2"><strong>Feedback:</strong> {answer.feedback}</p>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRetake}
        className="w-full btn btn-primary flex items-center justify-center gap-2"
      >
        <FiEdit /> Retake Interview
      </button>
    </div>
  );
};

export default ResultCard;
