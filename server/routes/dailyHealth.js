// routes/dailyHealth.js
const express = require('express');
const router = express.Router();

const healthController = require('../controllers/HealthController');

// Add or update data
router.post('/save', healthController.saveDailyHealthData);

// Get data for a specific date
router.get('/:userId/:date', healthController.getDailyHealthData);

// Get data for a date range
router.post('/range', healthController.getRangeHealthData);

module.exports = router;