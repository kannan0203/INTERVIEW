import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { resultAPI } from '../services/api';
import ResultCard from '../components/ResultCard';

const Result = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const res = await resultAPI.getResultById(id);
      setResult(res.data.result);
    } catch (error) {
      console.error('Error fetching result:', error);
      alert('Could not load result');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  if (!result) {
    return <div className="text-center py-20">Result not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Interview Results</h1>
      <ResultCard
        result={result}
        onRetake={() => navigate('/practice')}
      />
    </div>
  );
};

export default Result;
