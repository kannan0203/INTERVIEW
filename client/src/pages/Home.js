import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiArrowRight, FiMic, FiBarChart2, FiAward } from 'react-icons/fi';

const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Master Your Interview Skills
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Practice and prepare for your dream job with AI-powered interview simulations
          </p>
          <div className="flex gap-4 justify-center">
            {user ? (
              <>
                <button
                  onClick={() => navigate('/practice')}
                  className="btn btn-primary flex items-center gap-2"
                >
                  Start Practicing <FiArrowRight />
                </button>
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-3 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition"
                >
                  View Dashboard
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="btn btn-primary flex items-center gap-2"
                >
                  Get Started <FiArrowRight />
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-6 py-3 border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20">
          {[
            {
              icon: <FiMic className="text-4xl" />,
              title: 'Voice Input',
              desc: 'Answer questions with voice or text',
            },
            {
              icon: <FiBarChart2 className="text-4xl" />,
              title: 'Analytics',
              desc: 'Track your performance with detailed insights',
            },
            {
              icon: <FiAward className="text-4xl" />,
              title: 'AI Feedback',
              desc: 'Get intelligent feedback on your answers',
            },
            {
              icon: <FiAward className="text-4xl" />,
              title: 'Leaderboard',
              desc: 'Compete with other learners globally',
            },
          ].map((feature, idx) => (
            <div key={idx} className="card text-center text-gray-800 animate-fade-in">
              <div className="flex justify-center mb-4 text-purple-600">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
