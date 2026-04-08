import React from 'react';
import AnimatedCard from './AnimatedCard';

export default function About() {
  return (
    <section className="w-full pt-40 bg-[#0a0a0a]">
      
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="flex items-center justify-between">
          
          {/* LEFT */}
          <div className="w-[45%] flex justify-center">
            <AnimatedCard />
          </div>

          {/* RIGHT */}
          <div className="w-[45%] text-white flex flex-col gap-6 pr-2">
            
            <h2 className="text-[60px] uppercase font-extrabold leading-[0.85] tracking-tight">
              Build a Professional GitHub Profile
              <span className="block text-transparent stroke-text mt-2">
                Without the Guesswork
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed">
              Turn your resume or skills into a clean, structured GitHub profile README in seconds.
              No design skills, no formatting struggles — just a polished profile that stands out to recruiters.
            </p>

            <ul className="space-y-4 mb-8">
              <li className='text-gray-300'>✔ Generate personalized GitHub README instantly</li>
              <li className='text-gray-300'>✔ AI-powered structure based on your skills & projects</li>
              <li className='text-gray-300'>✔ Designed to help beginners stand out</li>
            </ul>

            <button className="mt-4 px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition">
              Get Started
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}