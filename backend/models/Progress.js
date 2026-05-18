const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    skillsCompleted: {
      type: [String],
      default: [],
    },
    xp: {
      type: Number,
      default: 0,
    },
    quizScore: {
      type: Number,
      default: 0,
    },
    careerViews: {
      type: Map,
      of: Number,
      default: {},
    },
    resumeFilled: {
      type: Boolean,
      default: false,
    },
    storiesRead: {
      type: Number,
      default: 0,
    },
    resourcesBookmarked: {
      type: Number,
      default: 0,
    },
    badges: {
      type: [String],
      default: [],
    },
    streak: {
      type: Number,
      default: 0,
    },
    lastVisit: {
      type: Date,
      default: null,
    },
    favorites: {
      type: [String],
      default: [],
    },
    bookmarks: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Progress', progressSchema);
