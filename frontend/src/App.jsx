import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateExam from './pages/CreateExam';
import TakeExam from './pages/TakeExam';
import Results from './pages/Results';
import AdminResults from './pages/AdminResults';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/create-exam" element={<CreateExam />} />
        <Route path="/admin/results" element={<AdminResults />} />
        <Route path="/exam/:id" element={<TakeExam />} />
        <Route path="/results" element={<Results />} />
        {/* Add more routes as needed */}
      </Routes>
    </Router>
  );
}

export default App;
