const request = require('request');


// controllers/healthController.js
const DailyHealthData = require('../models/DailyHealthData');

// Save or update daily health data
exports.saveDailyHealthData = async (req, res) => {
  console.log("saveHealthData route hit");
  const { userId, date, calories, waterIntake, sleepHours } = req.body;

  try {
    const existingEntry = await DailyHealthData.findOne({ userId, date });

    if (existingEntry) {
      existingEntry.calories = calories;
      existingEntry.waterIntake = waterIntake;
      existingEntry.sleepHours = sleepHours;
      await existingEntry.save();
      return res.json({ success: true, message: "Entry updated", data: existingEntry });
    }

    const newEntry = new DailyHealthData({ userId, date, calories, waterIntake, sleepHours });
    await newEntry.save();
    res.json({ success: true, message: "Entry saved", data: newEntry });

  } catch (error) {
    res.status(500).json({ success: false, message: "Error saving data", error });
  }
};

// // Get health data for a specific date
// exports.getDailyHealthData = async (req, res) => {
//   const { userId, date } = req.params;

//   try {
//     const entry = await DailyHealthData.findOne({ userId, date });
//     res.json({ success: true, data: entry });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Error fetching data", error });
//   }
// };

// Update in healthController.js
exports.getDailyHealthData = async (req, res) => {
  const { userId, date } = req.params;
  
  try {
    // Convert string date to Date object
    const searchDate = new Date(date);
    
    // Set time to beginning of day
    searchDate.setHours(0, 0, 0, 0);
    
    // Set end of day for query
    const endOfDay = new Date(searchDate);
    endOfDay.setHours(23, 59, 59, 999);
    
    const entry = await DailyHealthData.findOne({ 
      userId, 
      date: { 
        $gte: searchDate,
        $lte: endOfDay
      }
    });
    
    res.json({ success: true, data: entry });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching data", error: error.message });
  }
};

// Get data for a date range (week/month)
exports.getRangeHealthData = async (req, res) => {
  const { userId, startDate, endDate } = req.body;

  try {
    const entries = await DailyHealthData.find({
      userId,
      date: { $gte: new Date(startDate), $lte: new Date(endDate) }
    });

    res.json({ success: true, data: entries });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching range data", error });
  }
};

