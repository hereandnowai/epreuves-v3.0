import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Results = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5002/api/results/my-results', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setResults(response.data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Results</h1>
          <Link to="/dashboard" className="text-[#D80621] font-semibold hover:underline">Back to Dashboard</Link>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading results...</div>
        ) : (
          <div className="space-y-4">
            {results.map((result) => (
              <div key={result.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{result.exam.title}</h3>
                  <p className="text-sm text-gray-500">Taken on {new Date(result.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-[#D80621]">{result.score}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider font-bold">Score</div>
                </div>
              </div>
            ))}
            {results.length === 0 && (
              <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                You haven't taken any exams yet.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
