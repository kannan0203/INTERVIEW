import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { questionAPI } from '../services/api';

const Practice = () => {
  const [category, setCategory] = useState('HR');
  const [difficulty, setDifficulty] = useState('Easy');
  const [categories, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('General');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFilters();
  }, []);

  const fetchFilters = async () => {
    try {
      const [catsRes, compsRes] = await Promise.all([
        questionAPI.getCategories(),
        questionAPI.getCompanies(),
      ]);
      setCategories(catsRes.data.categories);
      setCompanies(compsRes.data.companies);
    } catch (error) {
      console.error('Error fetching filters:', error);
    }
  };

  const startInterview = async () => {
    setLoading(true);
    try {
      const res = await questionAPI.getRandomQuestions({
        category,
        difficulty,
        count: 5,
      });
      navigate('/interview-room', {
        state: {
          questions: res.data.questions,
          interviewType: category,
          difficulty,
          company: selectedCompany,
        },
      });
    } catch (error) {
      console.error('Error starting interview:', error);
      alert('Failed to start interview');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Practice Interview</h1>

      <div className="card max-w-2xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Interview Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border rounded-lg"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat} Interview
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Difficulty Level</label>
            <div className="flex gap-3">
              {['Easy', 'Medium', 'Hard'].map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    difficulty === level
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Company (Optional)</label>
            <select
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              className="w-full p-3 border rounded-lg"
            >
              {companies.map((comp) => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={startInterview}
            disabled={loading}
            className="w-full btn btn-primary disabled:opacity-50"
          >
            {loading ? 'Starting...' : 'Start Interview'}
          </button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="card">
          <h3 className="font-bold mb-2">💼 Interview Types</h3>
          <ul className="text-sm space-y-1">
            <li>• HR Interview</li>
            <li>• Technical Interview</li>
            <li>• Aptitude Interview</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-bold mb-2">📊 Features</h3>
          <ul className="text-sm space-y-1">
            <li>• Voice & Text Input</li>
            <li>• Real-time Feedback</li>
            <li>• AI-Generated Answers</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-bold mb-2">⏱️ Duration</h3>
          <ul className="text-sm space-y-1">
            <li>• 5 Questions</li>
            <li>• 2 min per question</li>
            <li>• ~10 mins total</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Practice;
