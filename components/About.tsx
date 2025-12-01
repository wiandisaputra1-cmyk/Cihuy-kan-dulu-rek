import React, { useState } from 'react';
import { ThemeMode } from '../types';

interface AboutProps {
  onProfileClick: () => void;
  theme: ThemeMode;
}

const About: React.FC<AboutProps> = ({ onProfileClick, theme }) => {
  const [clickCount, setClickCount] = useState(0);

  const handleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    // Trigger clean mode on 5th click or toggle back if already in clean/folklore mode
    if (newCount === 5 || theme !== 'default') {
      onProfileClick();
      if (theme === 'default') setClickCount(0); // Reset only if we just triggered it
    }
  };

  // Style helpers
  const isClean = theme === 'clean';
  const isFolklore = theme === 'folklore';

  let borderColor = 'border-white';
  if (isClean) borderColor = 'border-clean-text';
  if (isFolklore) borderColor = 'border-folklore-text';

  let textColor = 'text-white';
  if (isClean) textColor = 'text-clean-text';
  if (isFolklore) textColor = 'text-folklore-text';

  let subTextColor = 'text-gray-400';
  if (isClean) subTextColor = 'text-clean-text/70';
  if (isFolklore) subTextColor = 'text-folklore-text/70';

  const fontClass = isFolklore ? 'font-folklore' : 'font-sans';
  const displayFont = isFolklore ? 'font-folklore italic' : 'font-display';

  return (
    <section className={`min-h-screen grid grid-cols-1 md:grid-cols-2 ${borderColor} border-b reveal`}>
      <div className={`p-8 md:p-16 flex items-center justify-center border-b md:border-b-0 md:border-r ${borderColor}`}>
        <div 
          onClick={handleClick}
          className="relative w-64 h-64 md:w-96 md:h-96 cursor-pointer group"
        >
          <img 
            src="https://picsum.photos/400/400" 
            alt="Wiandi Saputra" 
            className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 ease-in-out ${theme !== 'default' ? 'rounded-full' : 'rounded-none'}`}
          />
          <div className="absolute top-0 left-0 w-full h-full border border-current scale-105 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"></div>
        </div>
      </div>

      <div className={`p-8 md:p-16 flex flex-col justify-center ${fontClass}`}>
        <h2 className={`text-6xl md:text-8xl ${displayFont} font-bold mb-8 uppercase leading-none ${textColor}`}>
          About
        </h2>
        
        <div className="space-y-6 text-lg md:text-xl">
          <div>
            <span className={`text-xs uppercase tracking-widest block mb-2 ${subTextColor}`}>Full Name</span>
            <p className={`font-bold uppercase ${textColor}`}>Wiandi Saputra</p>
          </div>
          
          <div>
            <span className={`text-xs uppercase tracking-widest block mb-2 ${subTextColor}`}>Description</span>
            <p className={`leading-relaxed ${textColor}`}>
              A visionary aiming to deconstruct the web through brutalist aesthetics and minimalist interactions. Creating digital experiences that leave a mark.
            </p>
          </div>

          <div>
            <span className={`text-xs uppercase tracking-widest block mb-2 ${subTextColor}`}>Education</span>
            <div className={`border-l-2 pl-4 ${borderColor}`}>
              <p className={`font-bold ${textColor}`}>SMK Negeri 1 Pemangkat</p>
              <p className={`text-sm ${subTextColor}`}>2023 - NOW</p>
            </div>
          </div>

          {isFolklore && (
            <div className="mt-8 pt-6 border-t border-folklore-text/20 animate-fade-in">
              <p className="text-2xl italic leading-relaxed">
                "At least, i'm trying"
              </p>
              <p className="text-sm mt-2 opacity-70">— this is me trying - Taylor Swift</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;