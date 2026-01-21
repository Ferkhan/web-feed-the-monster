const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  level: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  duration: {
    type: Number,
    required: true,
  },
  correct: {
    type: Number,
    required: true,
  },
  incorrect: {
    type: Number,
    required: true,
  },
  livesLeft: {
    type: Number,
    required: true,
    min: 0,
    max: 3,
  },
  successful: {
    type: Boolean,
    required: true,
  },
});

module.exports = mongoose.model('Attempt', attemptSchema); 