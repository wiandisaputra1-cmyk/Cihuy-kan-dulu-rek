import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center border-b border-white/20 p-4 relative overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-[1fr_1px_1fr] pointer-events-none opacity-20">
        <div className="border-r border-white"></div>
        <div className="border-r border-white"></div>
      </div>
      
      <div className="relative z-10 text-center uppercase font-display leading-[0.85] tracking-tighter">
        <div className="text-[12vw] md:text-[8vw] font-bold mix-blend-difference">
          <span className="block hover:translate-x-4 transition-transform duration-300">Wiandi</span>
          <span className="block hover:-translate-x-4 transition-transform duration-300 text-transparent stroke-2 stroke-white kinetic-text">Saputra</span>
        </div>
        
        <div className="mt-8 text-sm md:text-xl font-sans font-light tracking-[0.5em] animate-pulse">
          Creative Developer / Designer
        </div>
      </div>

      <div className="absolute bottom-10 left-10 hidden md:block font-mono text-xs">
        SCROLL FOR MORE<br />
        (c) 2024-2025
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] rounded-full border border-white/10 animate-[spin_10s_linear_infinite] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] rounded-full border border-white/10 animate-[spin_15s_linear_infinite_reverse] pointer-events-none"></div>
    </section>
  );
};

export default Hero;