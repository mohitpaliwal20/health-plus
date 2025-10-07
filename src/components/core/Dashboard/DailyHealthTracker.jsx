// import { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import { FaPlus, FaMinus } from "react-icons/fa";
// import { RiWaterFlashLine, RiMoonLine, RiRestaurantLine } from "react-icons/ri";
// import axios from "axios";

// export default function DailyHealthTracker() {
//   const { user } = useSelector((state) => state.profile);
//   const { token } = useSelector((state) => state.auth);
//   console.log("DailyHealthTracker rendered");
  
//   // Initial state values
//   const [caloriesConsumed, setCaloriesConsumed] = useState(0);
//   const [waterIntake, setWaterIntake] = useState(0); // in glasses (assume 1 glass = 250ml)
//   const [sleepHours, setSleepHours] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [todayDate, setTodayDate] = useState('');
  
//   // Goals (could come from user profile in a real app)
//   const caloriesGoal = user?.dailyRequiredCalories || 2000;
//   const waterGoal = 8; // 8 glasses recommended
//   const sleepGoal = 8; // 8 hours recommended

//   // Format today's date as YYYY-MM-DD
//   useEffect(() => {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = String(today.getMonth() + 1).padStart(2, '0');
//     const day = String(today.getDate()).padStart(2, '0');
//     setTodayDate(`${year}-${month}-${day}`);
//   }, []);

//   // Fetch health data for today
//   useEffect(() => {
//     const fetchDailyStats = async () => {
//       if (!user?._id || !todayDate) return;
      
//       setLoading(true);
//       try {
//         const response = await axios.get(`http://localhost:4000/api/v1/health/${user._id}/${todayDate}`, {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         });
        
//         if (response.data.success && response.data.data) {
//           const data = response.data.data;
//           setCaloriesConsumed(data.calories || 0);
//           setWaterIntake(data.waterIntake || 0);
//           setSleepHours(data.sleepHours || 0);
//         } else {
//           // No data for today, set defaults
//           setCaloriesConsumed(0);
//           setWaterIntake(0);
//           setSleepHours(0);
//         }
//         setError(null);
//       } catch (err) {
//         console.error("Error fetching health data:", err);
//         setError("Could not load your health data. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDailyStats();
//   }, [user?._id, todayDate, token]);

//   // Save health data to backend
//   const saveHealthData = async () => {
//     if (!user?._id || !todayDate) return;
    
//     try {
//       await axios.post('http://localhost:4000/api/v1/health/save', {
//         userId: user._id,
//         date: todayDate,
//         calories: caloriesConsumed,
//         waterIntake: waterIntake,
//         sleepHours: sleepHours
//       }, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
      
//       console.log("Health data saved successfully");
//     } catch (err) {
//       console.error("Error saving health data:", err);
//       setError("Failed to save your health data. Please try again.");
//     }
//   };

//   // Handlers for updating values
//   const handleAddCalories = (amount) => {
//     const newValue = Math.max(0, caloriesConsumed + amount);
//     setCaloriesConsumed(newValue);
//     setTimeout(() => saveHealthData(), 500);
//   };

//   const handleAddWater = (glasses) => {
//     const newValue = Math.max(0, waterIntake + glasses);
//     setWaterIntake(newValue);
//     setTimeout(() => saveHealthData(), 500);
//   };

//   const handleAddSleep = (hours) => {
//     // Update sleep hours and ensure it's within valid range (0-24)
//     const newValue = Math.max(0, Math.min(24, sleepHours + hours));
//     setSleepHours(newValue);
//     // Debugging line
//     console.log(`Sleep updated: ${sleepHours} -> ${newValue}, progress: ${(newValue / sleepGoal) * 100}%`);
//     setTimeout(() => saveHealthData(), 500);
//   };

//   // Calculate progress percentages
//   const caloriesProgress = Math.min(100, (caloriesConsumed / caloriesGoal) * 100);
//   const waterProgress = Math.min(100, (waterIntake / waterGoal) * 100);
//   const sleepProgress = Math.min(100, (sleepHours / sleepGoal) * 100);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <p className="text-richblack-300">Loading your health data...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <h1 className="mb-14 text-3xl font-medium text-richblack-5">Daily Health Tracker</h1>
      
//       {error && (
//         <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
//           {error}
//         </div>
//       )}
      
//       {/* Summary Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
//         <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
//           <div className="flex items-center gap-3 mb-4">
//             <RiRestaurantLine className="text-yellow-50 text-2xl" />
//             <h2 className="text-lg font-medium text-richblack-5">Calories</h2>
//           </div>
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold text-richblack-5">{caloriesConsumed}</p>
//               <p className="text-sm text-richblack-300">of {caloriesGoal} kcal</p>
//             </div>
//             <div className="w-16 h-16">
//               <CircularProgressbar
//                 value={caloriesProgress}
//                 text={`${Math.round(caloriesProgress)}%`}
//                 styles={buildStyles({
//                   textSize: '22px',
//                   pathColor: '#FFD60A',
//                   textColor: '#F1F2FF',
//                   trailColor: '#2C333F',
//                 })}
//               />
//             </div>
//           </div>
//         </div>

//         <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
//           <div className="flex items-center gap-3 mb-4">
//             <RiWaterFlashLine className="text-blue-300 text-2xl" />
//             <h2 className="text-lg font-medium text-richblack-5">Water Intake</h2>
//           </div>
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold text-richblack-5">{waterIntake}</p>
//               <p className="text-sm text-richblack-300">of {waterGoal} glasses</p>
//             </div>
//             <div className="w-16 h-16">
//               <CircularProgressbar
//                 value={waterProgress}
//                 text={`${Math.round(waterProgress)}%`}
//                 styles={buildStyles({
//                   textSize: '22px',
//                   pathColor: '#60A5FA',
//                   textColor: '#F1F2FF',
//                   trailColor: '#2C333F',
//                 })}
//               />
//             </div>
//           </div>
//         </div>

//         <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
//           <div className="flex items-center gap-3 mb-4">
//             <RiMoonLine className="text-indigo-300 text-2xl" />
//             <h2 className="text-lg font-medium text-richblack-5">Sleep</h2>
//           </div>
//           <div className="flex justify-between items-center">
//             <div>
//               <p className="text-3xl font-bold text-richblack-5">{sleepHours}</p>
//               <p className="text-sm text-richblack-300">of {sleepGoal} hours</p>
//             </div>
//             <div className="w-16 h-16">
//               <CircularProgressbar
//                 value={sleepProgress}
//                 text={`${Math.round(sleepProgress)}%`}
//                 styles={buildStyles({
//                   textSize: '22px',
//                   pathColor: '#8B5CF6',
//                   textColor: '#F1F2FF',
//                   trailColor: '#2C333F',
//                 })}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Detailed Tracking Section */}
//       <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8">
//         <h2 className="text-xl font-medium text-richblack-5 mb-6">Update Today's Progress</h2>
        
//         {/* Calories Tracking */}
//         <div className="mb-8">
//           <div className="flex justify-between items-center mb-4">
//             <div className="flex items-center gap-2">
//               <RiRestaurantLine className="text-yellow-50 text-xl" />
//               <h3 className="text-md font-medium text-richblack-5">Calories Intake</h3>
//             </div>
//             <div className="flex items-center gap-3">
//               <button 
//                 onClick={() => handleAddCalories(-100)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaMinus size={12} />
//               </button>
//               <span className="text-richblack-5 font-medium w-20 text-center">{caloriesConsumed} kcal</span>
//               <button 
//                 onClick={() => handleAddCalories(100)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaPlus size={12} />
//               </button>
//             </div>
//           </div>
//           <div className="w-full bg-richblack-700 rounded-full h-4">
//             <div 
//               className="bg-yellow-50 h-4 rounded-full transition-all duration-300"
//               style={{ width: `${caloriesProgress}%` }}
//             ></div>
//           </div>
//         </div>

//         {/* Water Tracking */}
//         <div className="mb-8">
//           <div className="flex justify-between items-center mb-4">
//             <div className="flex items-center gap-2">
//               <RiWaterFlashLine className="text-blue-300 text-xl" />
//               <h3 className="text-md font-medium text-richblack-5">Water Intake</h3>
//             </div>
//             <div className="flex items-center gap-3">
//               <button 
//                 onClick={() => handleAddWater(-1)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaMinus size={12} />
//               </button>
//               <span className="text-richblack-5 font-medium w-20 text-center">{waterIntake} glasses</span>
//               <button 
//                 onClick={() => handleAddWater(1)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaPlus size={12} />
//               </button>
//             </div>
//           </div>
//           <div className="w-full bg-richblack-700 rounded-full h-4">
//             <div 
//               className="bg-blue-300 h-4 rounded-full transition-all duration-300"
//               style={{ width: `${waterProgress}%` }}
//             ></div>
//           </div>
//         </div>

//         {/* Sleep Tracking */}
//         <div>
//           <div className="flex justify-between items-center mb-4">
//             <div className="flex items-center gap-2">
//               <RiMoonLine className="text-indigo-300 text-xl" />
//               <h3 className="text-md font-medium text-richblack-5">Sleep Duration</h3>
//             </div>
//             <div className="flex items-center gap-3">
//               <button 
//                 onClick={() => handleAddSleep(-0.5)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaMinus size={12} />
//               </button>
//               <span className="text-richblack-5 font-medium w-20 text-center">{sleepHours} hours</span>
//               <button 
//                 onClick={() => handleAddSleep(0.5)}
//                 className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
//               >
//                 <FaPlus size={12} />
//               </button>
//             </div>
//           </div>
//           <div className="w-full bg-richblack-700 rounded-full h-4">
//             <div 
//               className="bg-indigo-300 h-4 rounded-full transition-all duration-300"
//               style={{ width: `${sleepProgress}%` }}
//             ></div>
//           </div>
//         </div>
//       </div>

//       {/* Health Tips */}
//       <div className="mt-10 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8">
//         <h2 className="text-xl font-medium text-richblack-5 mb-4">Health Tips</h2>
//         <ul className="list-disc pl-5 space-y-2">
//           <li className="text-richblack-100">
//             Aim for at least {waterGoal} glasses of water per day to stay properly hydrated.
//           </li>
//           <li className="text-richblack-100">
//             {sleepGoal} hours of quality sleep is important for recovery and overall health.
//           </li>
//           <li className="text-richblack-100">
//             Your daily calorie goal is based on your body metrics and activity level.
//           </li>
//         </ul>
//       </div>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { FaPlus, FaMinus, FaCalendarAlt, FaSearch } from "react-icons/fa";
import { RiWaterFlashLine, RiMoonLine, RiRestaurantLine } from "react-icons/ri";
import axios from "axios";

export default function DailyHealthTracker() {
  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  console.log("DailyHealthTracker rendered");
  
  // Initial state values
  const [caloriesConsumed, setCaloriesConsumed] = useState(0);
  const [waterIntake, setWaterIntake] = useState(0); // in glasses (assume 1 glass = 250ml)
  const [sleepHours, setSleepHours] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [dateSearchInput, setDateSearchInput] = useState('');
  
  // Goals (could come from user profile in a real app)
  const caloriesGoal = user?.dailyRequiredCalories || 2000;
  const waterGoal = 8; // 8 glasses recommended
  const sleepGoal = 8; // 8 hours recommended

  // Format today's date as YYYY-MM-DD and set as default selected date
  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    setSelectedDate(formattedDate);
    setDateSearchInput(formattedDate);
  }, []);

  // Fetch health data for selected date
  useEffect(() => {
    const fetchDailyStats = async () => {
      if (!user?._id || !selectedDate) return;
      
      setLoading(true);
      try {
        const response = await axios.get(`http://localhost:4000/api/v1/health/${user._id}/${selectedDate}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (response.data.success && response.data.data) {
          const data = response.data.data;
          setCaloriesConsumed(data.calories || 0);
          setWaterIntake(data.waterIntake || 0);
          setSleepHours(data.sleepHours || 0);
        } else {
          // No data for selected date, set defaults
          setCaloriesConsumed(0);
          setWaterIntake(0);
          setSleepHours(0);
        }
        setError(null);
      } catch (err) {
        console.error("Error fetching health data:", err);
        setError("Could not load your health data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDailyStats();
  }, [user?._id, selectedDate, token]);

  // Save health data to backend
  const saveHealthData = async () => {
    if (!user?._id || !selectedDate) return;
    
    try {
      await axios.post('http://localhost:4000/api/v1/health/save', {
        userId: user._id,
        date: selectedDate,
        calories: caloriesConsumed,
        waterIntake: waterIntake,
        sleepHours: sleepHours
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log("Health data saved successfully");
    } catch (err) {
      console.error("Error saving health data:", err);
      setError("Failed to save your health data. Please try again.");
    }
  };

  // Handlers for updating values
  const handleAddCalories = (amount) => {
    const newValue = Math.max(0, caloriesConsumed + amount);
    setCaloriesConsumed(newValue);
    setTimeout(() => saveHealthData(), 500);
  };

  const handleAddWater = (glasses) => {
    const newValue = Math.max(0, waterIntake + glasses);
    setWaterIntake(newValue);
    setTimeout(() => saveHealthData(), 500);
  };

  const handleAddSleep = (hours) => {
    // Update sleep hours and ensure it's within valid range (0-24)
    const newValue = Math.max(0, Math.min(24, sleepHours + hours));
    setSleepHours(newValue);
    // Save to backend after state update
    // setTimeout(() => saveHealthData(), 500);
    saveHealthData(); // Save immediately for sleep changes
  };

  // Handle date search
  const handleDateSearch = (e) => {
    if (e) e.preventDefault();
    // Validate date format
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (dateRegex.test(dateSearchInput)) {
      setSelectedDate(dateSearchInput);
      setShowCalendar(false);
    } else {
      setError("Please enter a valid date in YYYY-MM-DD format");
    }
  };

  // Handle calendar date selection
  const handleCalendarChange = (e) => {
    const newDate = e.target.value;
    setDateSearchInput(newDate);
    setSelectedDate(newDate);
    setShowCalendar(false);
  };

  // Format date for display (YYYY-MM-DD to Month Day, Year)
  const formatDateForDisplay = (dateString) => {
    if (!dateString) return "";
    
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Check if selected date is today
  const isToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const todayFormatted = `${year}-${month}-${day}`;
    
    return selectedDate === todayFormatted;
  };

  // Calculate progress percentages
  const caloriesProgress = Math.min(100, (caloriesConsumed / caloriesGoal) * 100);
  const waterProgress = Math.min(100, (waterIntake / waterGoal) * 100);
  const sleepProgress = Math.min(100, (sleepHours / sleepGoal) * 100);
  console.log("Sleep Progress:", sleepProgress);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-richblack-300">Loading your health data...</p>
      </div>
    );
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-medium text-richblack-5">Daily Health Tracker</h1>
      
      {/* Date Selection */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-xl font-medium text-richblack-5">
          {isToday() ? "Today's Health Data" : `Health Data for ${formatDateForDisplay(selectedDate)}`}
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                value={dateSearchInput}
                onChange={(e) => setDateSearchInput(e.target.value)}
                placeholder="YYYY-MM-DD"
                className="w-full px-4 py-2 rounded-md bg-richblack-700 text-richblack-5 border border-richblack-600 focus:outline-none focus:border-yellow-50"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleDateSearch();
                  }
                }}
              />
              <button
                type="button"
                onClick={() => setShowCalendar(!showCalendar)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-richblack-300 hover:text-richblack-50"
              >
                <FaCalendarAlt />
              </button>
              
              {showCalendar && (
                <div className="absolute z-10 mt-1 bg-richblack-800 border border-richblack-700 rounded-md shadow-lg p-2">
                  <input
                    type="date"
                    value={dateSearchInput}
                    onChange={handleCalendarChange}
                    className="p-2 bg-richblack-700 text-richblack-5 rounded-md w-full"
                  />
                </div>
              )}
            </div>
            
            <button
              onClick={handleDateSearch}
              className="p-2 rounded-md bg-yellow-50 text-richblack-900 hover:bg-yellow-100 transition-all"
            >
              <FaSearch />
            </button>
          </div>
          
          <button
            onClick={() => {
              const today = new Date();
              const year = today.getFullYear();
              const month = String(today.getMonth() + 1).padStart(2, '0');
              const day = String(today.getDate()).padStart(2, '0');
              const todayFormatted = `${year}-${month}-${day}`;
              
              setSelectedDate(todayFormatted);
              setDateSearchInput(todayFormatted);
            }}
            className="px-4 py-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
          >
            Today
          </button>
        </div>
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md">
          {error}
        </div>
      )}
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
          <div className="flex items-center gap-3 mb-4">
            <RiRestaurantLine className="text-yellow-50 text-2xl" />
            <h2 className="text-lg font-medium text-richblack-5">Calories</h2>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-3xl font-bold text-richblack-5">{caloriesConsumed}</p>
              <p className="text-sm text-richblack-300">of {caloriesGoal} kcal</p>
            </div>
            <div className="w-16 h-16">
              <CircularProgressbar
                key={sleepHours} 
                value={caloriesProgress}
                text={`${Math.round(caloriesProgress)}%`}
                styles={buildStyles({
                  textSize: '22px',
                  pathColor: '#FFD60A',
                  textColor: '#F1F2FF',
                  trailColor: '#2C333F',
                })}
              />
            </div>
          </div>
        </div>

        <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
          <div className="flex items-center gap-3 mb-4">
            <RiWaterFlashLine className="text-blue-300 text-2xl" />
            <h2 className="text-lg font-medium text-richblack-5">Water Intake</h2>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-3xl font-bold text-richblack-5">{waterIntake}</p>
              <p className="text-sm text-richblack-300">of {waterGoal} glasses</p>
            </div>
            <div className="w-16 h-16">
              <CircularProgressbar
                value={waterProgress}
                text={`${Math.round(waterProgress)}%`}
                styles={buildStyles({
                  textSize: '22px',
                  pathColor: '#60A5FA',
                  textColor: '#F1F2FF',
                  trailColor: '#2C333F',
                })}
              />
            </div>
          </div>
        </div>

        <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
          <div className="flex items-center gap-3 mb-4">
            <RiMoonLine className="text-indigo-300 text-2xl" />
            <h2 className="text-lg font-medium text-richblack-5">Sleep</h2>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-3xl font-bold text-richblack-5">{sleepHours}</p>
              <p className="text-sm text-richblack-300">of {sleepGoal} hours</p>
            </div>
            <div className="w-16 h-16">
              <CircularProgressbar
                value={sleepProgress}
                text={`${Math.round(sleepProgress)}%`}
                
                styles={buildStyles({
                  textSize: '22px',
                  // pathColor: '#8B5CF6',
                  pathColor: '#A78BFA',
                  textColor: '#F1F2FF',
                  trailColor: '#2C333F',
                })}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Tracking Section - Only show editable controls for today */}
      <div className="rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8">
        <h2 className="text-xl font-medium text-richblack-5 mb-6">
          {isToday() ? "Update Today's Progress" : "Health Data"}
        </h2>
        
        {/* Calories Tracking */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <RiRestaurantLine className="text-yellow-50 text-xl" />
              <h3 className="text-md font-medium text-richblack-5">Calories Intake</h3>
            </div>
            {isToday() ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAddCalories(-100)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaMinus size={12} />
                </button>
                <span className="text-richblack-5 font-medium w-20 text-center">{caloriesConsumed} kcal</span>
                <button 
                  onClick={() => handleAddCalories(100)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            ) : (
              <span className="text-richblack-5 font-medium">{caloriesConsumed} kcal</span>
            )}
          </div>
          <div className="w-full bg-richblack-700 rounded-full h-4">
            <div 
              className="bg-yellow-50 h-4 rounded-full transition-all duration-300"
              style={{ width: `${caloriesProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Water Tracking */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <RiWaterFlashLine className="text-blue-300 text-xl" />
              <h3 className="text-md font-medium text-richblack-5">Water Intake</h3>
            </div>
            {isToday() ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAddWater(-1)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaMinus size={12} />
                </button>
                <span className="text-richblack-5 font-medium w-20 text-center">{waterIntake} glasses</span>
                <button 
                  onClick={() => handleAddWater(1)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            ) : (
              <span className="text-richblack-5 font-medium">{waterIntake} glasses</span>
            )}
          </div>
          <div className="w-full bg-richblack-700 rounded-full h-4">
            <div 
              className="bg-blue-300 h-4 rounded-full transition-all duration-300"
              style={{ width: `${waterProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Sleep Tracking */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <RiMoonLine className="text-indigo-300 text-xl" />
              <h3 className="text-md font-medium text-richblack-5">Sleep Duration</h3>
            </div>
            {isToday() ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAddSleep(-0.5)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaMinus size={12} />
                </button>
                <span className="text-richblack-5 font-medium w-20 text-center">{sleepHours} hours</span>
                <button 
                  onClick={() => handleAddSleep(0.5)}
                  className="p-2 rounded-md bg-richblack-700 text-richblack-50 hover:bg-richblack-600 transition-all"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            ) : (
              <span className="text-richblack-5 font-medium">{sleepHours} hours</span>
            )}
          </div>
          <div className="w-full bg-richblack-700 rounded-full h-4">
            <div 
              className="bg-indigo-300 h-4 rounded-full transition-all duration-300"
              style={{ width: `${(sleepHours / sleepGoal) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Health Tips */}
      <div className="mt-10 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8">
        <h2 className="text-xl font-medium text-richblack-5 mb-4">Health Tips</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li className="text-richblack-100">
            Aim for at least {waterGoal} glasses of water per day to stay properly hydrated.
          </li>
          <li className="text-richblack-100">
            {sleepGoal} hours of quality sleep is important for recovery and overall health.
          </li>
          <li className="text-richblack-100">
            Your daily calorie goal is based on your body metrics and activity level.
          </li>
        </ul>
      </div>
    </>
  );
}