import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { resultAPI, userAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import AnalyticsChart from '../components/AnalyticsChart';
import { FiTrendingUp, FiAward, FiTarget, FiPlay } from 'react-icons/fi';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [analytics, setAnalytics] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const analyticsRes = await resultAPI.getAnalytics();
      const resultsRes = await resultAPI.getUserResults({ limit: 5 });
      setAnalytics(analyticsRes.data);
      setResults(resultsRes.data.results);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Interviews</p>
              <p className="text-3xl font-bold text-purple-600">{analytics?.totalInterviews || 0}</p>
            </div>
            <FiTarget className="text-3xl text-purple-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Average Score</p>
              <p className="text-3xl font-bold text-blue-600">{analytics?.averageScore || 0}%</p>
            </div>
            <FiTrendingUp className="text-3xl text-blue-600" />
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Best Score</p>
              <p className="text-3xl font-bold text-green-600">{analytics?.bestScore || 0}%</p>
            </div>
            <FiAward className="text-3xl text-green-600" />
          </div>
        </div>

        <div className="card">
          <button
            onClick={() => navigate('/practice')}
            className="w-full h-full flex flex-col justify-center items-center gap-2 hover:scale-105 transition"
          >
            <FiPlay className="text-4xl text-orange-600" />
            <p className="text-sm font-semibold">Start New Interview</p>
          </button>
        </div>
      </div>

      {/* Analytics Chart */}
      {analytics && Object.keys(analytics.categoryWisePerformance || {}).length > 0 && (
        <div className="card mb-8">
          <AnalyticsChart analytics={analytics} />
        </div>
      )}

      {/* Recent Results */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Recent Interviews</h2>
        {results.length === 0 ? (
          <p className="text-gray-600">No interviews yet. Start practicing!</p>
        ) : (
          <div className="space-y-3">
            {results.map((result) => (
              <div
                key={result._id}
                className="flex justify-between items-center border-b pb-3 cursor-pointer hover:bg-gray-50 p-2 rounded transition"
                onClick={() => navigate(`/result/${result._id}`)}
              >
                <div>
                  <p className="font-semibold">{result.interviewType} Interview</p>
                  <p className="text-sm text-gray-600">
                    {new Date(result.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-purple-600">{result.score}%</p>
                  <p className="text-sm text-gray-600">Accuracy: {result.accuracy}%</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
