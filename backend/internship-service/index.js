const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const Internship = require('./models/Internship');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/internmatch')
  .then(async () => {
    console.log('MongoDB connected!');
    const count = await Internship.countDocuments();
    if (count === 0) {
      await Internship.insertMany([
        { company: 'Google', role: 'Frontend Intern', skills: ['React', 'JavaScript', 'CSS'], duration: '3 months', location: 'Remote' },
        { company: 'Microsoft', role: 'Backend Intern', skills: ['Python', 'SQL', 'Django'], duration: '6 months', location: 'Hybrid' },
        { company: 'Flipkart', role: 'ML Intern', skills: ['Python', 'Machine Learning', 'NumPy'], duration: '3 months', location: 'Bangalore' },
        { company: 'Amazon', role: 'DevOps Intern', skills: ['Docker', 'Linux', 'AWS'], duration: '6 months', location: 'Remote' },
        { company: 'Razorpay', role: 'Fullstack Intern', skills: ['React', 'Node.js', 'SQL'], duration: '3 months', location: 'Bangalore' },
        { company: 'Zomato', role: 'Data Intern', skills: ['Python', 'SQL', 'Data Analysis'], duration: '3 months', location: 'Remote' },
      ]);
      console.log('Sample internships added!');
    }
  })
  .catch(err => console.log('MongoDB error:', err));

// Get all internships
app.get('/api/internships', async (req, res) => {
  const internships = await Internship.find();
  res.json(internships);
});

// Post a new internship
app.post('/api/internships', async (req, res) => {
  try {
    const { company, role, skills, duration, location } = req.body;
    const internship = new Internship({
      company, role,
      skills: typeof skills === 'string' ? skills.split(',').map(s => s.trim()) : skills,
      duration, location
    });
    await internship.save();
    res.status(201).json(internship);
  } catch (err) {
    res.status(500).json({ message: 'Error creating internship' });
  }
});

// Match internships by skills
app.get('/api/internships/match', async (req, res) => {
  const { skills } = req.query;
  if (!skills) {
    const all = await Internship.find();
    return res.json(all);
  }

  const userSkills = skills.split(',').map(s => s.trim().toLowerCase());
  const internships = await Internship.find();

  const matched = internships.map(internship => {
    const internshipSkills = internship.skills.map(s => s.toLowerCase());
    const matchCount = userSkills.filter(s => internshipSkills.includes(s)).length;
    const matchScore = Math.round((matchCount / internshipSkills.length) * 100);
    return { ...internship.toObject(), matchScore };
  })
  .filter(i => i.matchScore > 0)
  .sort((a, b) => b.matchScore - a.matchScore);

  res.json(matched);
});

app.get('/', (req, res) => {
  res.json({ message: 'Internship Service is running!' });
});

const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`Internship Service running on port ${PORT}`);
});
