import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [resume, setResume] = useState(null);
  const [skills, setSkills] = useState('');
  const [saved, setSaved] = useState(false);
  const [internships, setInternships] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) setResume(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skillsArray = skills.split(',').map(s => s.trim());
      const res = await axios.post('http://localhost:5003/api/recommend', { skills: skillsArray });
      setInternships(res.data);
      setSaved(true);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const getMatchColor = (score) => {
    if (score >= 80) return 'bg-green-100 text-green-700';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">InternMatch</h1>
        <div className="flex items-center space-x-4">
          <span className="text-gray-600">Welcome, {user?.name}!</span>
          <button onClick={handleLogout} className="text-red-500 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Your Profile</h2>

        {/* Resume Upload */}
        <div className="bg-white rounded-xl shadow p-8 mb-8">
          <h3 className="text-xl font-bold text-gray-700 mb-4">📄 Upload Your Resume</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center">
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="hidden"
                id="resume-upload"
              />
              <label htmlFor="resume-upload" className="cursor-pointer">
                <div className="text-4xl mb-2">📁</div>
                <p className="text-gray-500">Click to upload your resume</p>
                <p className="text-gray-400 text-sm">PDF, DOC, DOCX supported</p>
              </label>
              {resume && (
                <p className="mt-3 text-green-600 font-semibold">✅ {resume.name} selected</p>
              )}
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-semibold">Your Skills</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="e.g. Python, React, SQL"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
              />
              <p className="text-gray-400 text-sm mt-1">Separate skills with commas</p>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-semibold"
            >
              {loading ? 'Finding matches...' : 'Find Matching Internships'}
            </button>
          </form>

          {saved && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4 text-green-700">
              ✅ Found {internships.length} matching internships using AI recommendation engine!
            </div>
          )}
        </div>

        {/* Matched Internships */}
        <div className="bg-white rounded-xl shadow p-8">
          <h3 className="text-xl font-bold text-gray-700 mb-4">🎯 Matched Internships</h3>
          {internships.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Enter your skills above to find matching internships</p>
          ) : (
            <div className="space-y-4">
              {internships.map((item, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-gray-800">{item.role}</h4>
                    <p className="text-gray-500">{item.company}</p>
                    <p className="text-gray-400 text-sm mt-1">Skills: {item.skills.join(', ')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getMatchColor(item.matchScore)}`}>
                      {item.matchScore}% match
                    </span>
                    <br />
                    <button className="mt-2 text-blue-600 hover:underline text-sm">Apply →</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
