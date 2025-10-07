import React from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import HighlightText from '../components/core/HomePage/HighlightText'
import Button from '../components/core/HomePage/Button'
import video from '../assets/video.mp4'
import { useState } from "react"
import coach1 from '../assets/coach1.jpg'
import coach2 from '../assets/coach2.jpg'
import coach3 from '../assets/coach3.jpg'
import Cal from '../components/core/HomePage/Calculation'


const Home = () => {
  const [age, setage] = useState(null)
  const [weight, setweight] = useState(0)
  const [height, setheight] = useState(0)
  const [showResult, setShowResult] = useState(false);


  return (
    <div>
      {/* Section 1 */}
      <div className="relative mx-auto flex flex-col w-11/12 items-center text-white justify-between max-w-maxContent">
        <Link to={"/signup"}>
          <div className='group mt-16 p-1 mx-auto rounded-full bg-richblack-800 font-bold text-richblack-200 transition-all duration-200 hover:scale-95 w-fit'>
            <div className='flex flex-row items-center gap- rounded-full px-10 py-[5px] group-hover:bg-richblack-900'>
              <p>Become an Instructor</p>
              <FaArrowRight />
            </div>
          </div>
        </Link>

        <div className='text-center text-4xl font-semibold mt-4'>
          Your journey to a
          <HighlightText text={" healthier future "}></HighlightText>
          starts today
        </div>

        <div className='mt-4 w-[90%] text-center text-lg font-bold text-richblack-300'>
          With the help of our platform, transform your life in a healthier way. Track your daily calories effortlessly, and explore the latest courses to learn better habits for a healthy lifestyle.
        </div>

        <div className='flex flex-row gap-4 mt-8'>
          <Button text={"Learn More"} active={true} linkto={"/signup"}>
            Learn More
          </Button>

          <Button text={"Book a Demo"} active={false} linkto={"/login"}>
            Book a demo
          </Button>
        </div>

        <div className='shadow-blue-200 w-3/4 mt-5'>
          <video muted loop autoPlay>
            <source src={video} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Section 2 */}

      {/* Section 3: BMI Calculator */}
      <div className='flex flex-col text-white items-center justify-between mt-10'>
        <div className='flex flex-col w-[50%] text-white items-center justify-between mt-10 border-2 border-richblack-800 rounded-lg p-6'>
          <p className='text-white text-4xl font-semibold mb-6'>
            Calculate your <HighlightText text={"BMI"} />
          </p>
          <div className='flex flex-col gap-4 w-full'>
            {/* Input for Age */}
            <div className='flex flex-col'>
              <label htmlFor='age' className='text-lg font-medium mb-2'>Age</label>
              <input
                type='number'
                id='age'
                value={age}
                onChange={(e) => setage(e.target.value)}
                className='w-full p-2 rounded-md border border-richblack-700 bg-richblack-900 text-white'
                placeholder='Enter your age'
              />
            </div>

            {/* Input for Weight */}
            <div className='flex flex-col'>
              <label htmlFor='weight' className='text-lg font-medium mb-2'>Weight (kg)</label>
              <input
                type='number'
                id='weight'
                value={weight}
                onChange={(e) => setweight(e.target.value)}
                className='w-full p-2 rounded-md border border-richblack-700 bg-richblack-900 text-white'
                placeholder='Enter your weight in kg'
              />
            </div>

            {/* Input for Height */}
            <div className='flex flex-col'>
              <label htmlFor='height' className='text-lg font-medium mb-2'>Height (cm)</label>
              <input
                type='number'
                id='height'
                value={height}
                onChange={(e) => setheight(e.target.value)}
                className='w-full p-2 rounded-md border border-richblack-700 bg-richblack-900 text-white'
                placeholder='Enter your height in cm'
              />
            </div>
          </div>

          {/* Calculate Button */}
          <div className='mt-6'>
            <button
              onClick={() => {
                if (age && weight && height) {
                  setShowResult(true);
                } else {
                  alert("Please fill in all fields.");
                }
              }}
              className='px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-all'
            >
              Calculate BMI
            </button>
          </div>

          {/* Render BMI Result */}
          {showResult && (
            <div className='mt-6'>
              <Cal age={age} weight={weight} height={height} />
            </div>
          )}
        </div>
      </div>

      {/* sectoin 4 coaches */}
      <div className="bg-pure-greys-5 flex flex-col mt-10 pb-10">
        <div className="flex justify-center items-center mt-10">
          <p className='text-4xl font-semibold text-center'> Learn from the <HighlightText text={" Best Coaches "} /> worldwide</p>
        </div>
        <div className='mt-8 w-[90%] text-center text-lg font-bold translate-x-8 text-pure-greys-500'>
          Unlock your potential with personalized coaching from the best coaches worldwide. Gain expert guidance, tailored strategies, and support to achieve your fitness, wellness, and professional goals, no matter where you are.
        </div>

        <div className='flex flex-row w-[80%] justify-center items-center gap-8 translate-x-[15%] mt-8'>

          <div className='w-1/5 '>
            <img src={coach2} alt="coach2" className='rounded-lg' />
          </div>
          <div className='w-1/4'>
            <img src={coach1} alt="coach1" className='rounded-lg' />
          </div>
          <div className='w-1/5'>
            <img src={coach3} alt="coach3" className='rounded-lg' />
          </div>

        </div>

        <div className="mt-8 w-[90%] text-center text-lg font-bold translate-x-8 ">
          Get your personalized coaching today:
          <div className="w-1/6 flex justify-center items-center translate-x-[250%] mt-5"><Button text={"Get Started"} active={false} linkto={"/signup"} /></div>
        </div>

        {/* login/signup/dashboard */}
        <div>

        </div>


      </div>

    </div>
  )
}

export default Home