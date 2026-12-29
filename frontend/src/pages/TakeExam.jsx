import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const TakeExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5002/api/exams/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExam(response.data);
        setTimeLeft(response.data.duration * 60);
      } catch (error) {
        console.error('Error fetching exam:', error);
        alert('Failed to load exam');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchExam();
  }, [id, navigate]);

  useEffect(() => {
    if (timeLeft <= 0 && !loading && exam) {
      handleSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, exam]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(`http://localhost:5002/api/exams/${id}/submit`, {
        answers
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Exam submitted successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting exam:', error);
      alert('Failed to submit exam');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) return <div className="text-center py-20">Loading exam...</div>;
  if (!exam) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="sticky top-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100 mb-8 flex justify-between items-center z-10">
          <h1 className="text-xl font-bold text-gray-900">{exam.title}</h1>
          <div className={`text-lg font-mono font-bold ${timeLeft < 300 ? 'text-red-600' : 'text-gray-700'}`}>
            Time Left: {formatTime(timeLeft)}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {exam.questions.map((q, index) => (
            <div key={q.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <p className="text-lg font-medium text-gray-900 mb-6">
                <span className="text-[#D80621] mr-2">Q{index + 1}.</span>
                {q.text}
              </p>
              <div className="space-y-3">
                {q.options.map((option, oIndex) => (
                  <label key={oIndex} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={option}
                      checked={answers[q.id] === option}
                      onChange={() => handleAnswerChange(q.id, option)}
                      className="h-4 w-4 text-[#D80621] focus:ring-[#D80621]"
                    />
                    <span className="ml-3 text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#D80621] text-white px-12 py-3 rounded-md font-bold text-lg hover:bg-[#b0051b] transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Exam'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TakeExam;
