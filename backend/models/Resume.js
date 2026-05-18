const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    personalInfo: {
      name:     { type: String, default: '' },
      title:    { type: String, default: '' },
      email:    { type: String, default: '' },
      phone:    { type: String, default: '' },
      linkedin: { type: String, default: '' },
      github:   { type: String, default: '' },
    },
    summary: { type: String, default: '' },
    education: {
      degree:  { type: String, default: '' },
      college: { type: String, default: '' },
      year:    { type: String, default: '' },
      cgpa:    { type: String, default: '' },
    },
    skills: { type: [String], default: [] },
    experience: [
      {
        role:        { type: String, default: '' },
        company:     { type: String, default: '' },
        duration:    { type: String, default: '' },
        description: { type: String, default: '' },
      }
    ],
    projects: [
      {
        name:        { type: String, default: '' },
        stack:       { type: String, default: '' },
        description: { type: String, default: '' },
      }
    ],
    certifications: { type: [String], default: [] },
    atsScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
