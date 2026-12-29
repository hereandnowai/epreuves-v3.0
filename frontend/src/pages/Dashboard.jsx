import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5002/api/exams', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExams(response.data);
      } catch (error) {
        console.error('Error fetching exams:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans">
      <nav className="bg-white border-b border-slate-200 px-8 h-20 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img 
            src="https://raw.githubusercontent.com/hereandnowai/mc-hn-languages/refs/heads/main/logos_hn_languages/2021%20-%20HN%20Lang%20V3.0%20-%20logo%20alone.png" 
            alt="HN Logo" 
            className="h-10 w-auto"
          />
          <span className="text-xl font-bold tracking-tight text-slate-900">Epreuves</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center space-x-4">
            <Link to="/results" className="text-sm font-medium text-gray-500 hover:text-[#D80621]">My Results</Link>
            <span className="text-gray-600">Welcome, {user.name}</span>
            <button 
              onClick={handleLogout}
              className="text-sm font-bold text-[#D80621] hover:text-red-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Available Exams</h1>
        
        {loading ? (
          <div className="text-center py-12">Loading exams...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam) => (
              <div key={exam.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{exam.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{exam.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <span>⏱ {exam.duration} mins</span>
                  <span>📝 {exam._count?.questions || 0} Questions</span>
                </div>
                <Link
                  to={`/exam/${exam.id}`}
                  className="block w-full text-center bg-[#D80621] text-white py-2 rounded-md font-semibold hover:bg-[#b0051b] transition-colors"
                >
                  Start Exam
                </Link>
              </div>
            ))}
            {exams.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-dashed border-gray-300">
                No exams available at the moment.
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
