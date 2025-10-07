// models/DailyHealthData.js
const mongoose = require('mongoose');

const DailyHealthDataSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  calories: {
    type: Number,
    default: 0
  },
  waterIntake: {
    type: Number, // in liters or ml
    default: 0
  },
  sleepHours: {
    type: Number, // in hours
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('DailyHealthData', DailyHealthDataSchema);
