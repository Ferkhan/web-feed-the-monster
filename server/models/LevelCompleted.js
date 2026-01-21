const mongoose = require('mongoose');

const levelCompletedSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  levelNumber: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  cosmetic: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('LevelCompleted', levelCompletedSchema); 