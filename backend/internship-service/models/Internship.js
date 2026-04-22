const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  skills: [String],
  duration: { type: String, default: '3 months' },
  location: { type: String, default: 'Remote' },
  description: { type: String, default: '' },
  postedBy: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Internship', internshipSchema);
