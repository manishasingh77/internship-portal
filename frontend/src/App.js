import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './index.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';

function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">InternMatch</h1>
        <div className="space-x-4">
          <button onClick={() => navigate('/login')} className="text-gray-600 hover:text-blue-600">Login</button>
          <button onClick={() => navigate('/signup')} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Sign Up
          </button>
        </div>
      </nav>
      <div className="text-center py-24 px-4">
        <h2 className="text-5xl font-bold text-gray-800 mb-4">
          Find Internships That Match Your Skills
        </h2>
        <p className="text-xl text-gray-500 mb-8">
          AI-powered matching connects students with the right opportunities
        </p>
        <div className="space-x-4">
          <button onClick={() => navigate('/signup')} className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700">
            Find Internships
          </button>
          <button onClick={() => navigate('/signup')} className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg text-lg hover:bg-blue-50">
            Post Internship
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-8 px-16 pb-24">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold mb-2">Smart Matching</h3>
          <p className="text-gray-500">Get matched with internships based on your skills automatically</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="text-xl font-bold mb-2">Easy Apply</h3>
          <p className="text-gray-500">Apply to multiple internships with just one click</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-bold mb-2">Track Progress</h3>
          <p className="text-gray-500">Track all your applications in one dashboard</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
