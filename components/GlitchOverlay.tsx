import React, { useEffect, useState } from 'react';
import { GlitchStage } from '../types';

interface GlitchOverlayProps {
  stage: GlitchStage;
  on404Click: () => void;
}

interface GlitchText {
  id: number;
  text: string;
  top: number;
  left: number;
}

const GlitchOverlay: React.FC<GlitchOverlayProps> = ({ stage, on404Click }) => {
  const [texts, setTexts] = useState<GlitchText[]>([]);
  
  // Chaos Stage (Text Spawning)
  useEffect(() => {
    if (stage === 'chaos') {
      let count = 0;
      const interval = setInterval(() => {
        if (count >= 54) { // Limit to roughly 54 texts as requested
          clearInterval(interval);
          return;
        }
        
        const newText: GlitchText = {
          id: Date.now() + Math.random(),
          text: Math.random() > 0.5 ? 'WIANDI!' : 'W!',
          top: Math.random() * 90,
          left: Math.random() * 90,
        };

        setTexts(prev => [...prev, newText]);
        count++;
      }, 350); // Spawn rate to reach ~54 in 20s

      return () => clearInterval(interval);
    } else {
      setTexts([]);
    }
  }, [stage]);

  if (stage === 'none') return null;

  if (stage === 'chaos') {
    return (
      <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden mix-blend-difference">
        {texts.map((t) => (
          <div
            key={t.id}
            className="absolute font-serif font-bold text-red-600 text-4xl md:text-8xl glitch-text"
            style={{ top: `${t.top}%`, left: `${t.left}%` }}
          >
            {t.text}
          </div>
        ))}
      </div>
    );
  }

  if (stage === '404') {
    return (
      <div className="fixed inset-0 z-[200] bg-black text-red-600 font-mono flex flex-col items-center justify-center p-4">
        <h1 
          className="text-[15vw] leading-none font-bold animate-pulse cursor-pointer hover:text-red-500 transition-colors select-none"
          onClick={on404Click}
        >
          404
        </h1>
        <p className="text-xl mt-4">SYSTEM_FAILURE: REALITY_NOT_FOUND</p>
        <p className="text-xs mt-2 opacity-50">Click error code to troubleshoot...</p>
      </div>
    );
  }

  if (stage === 'loading') {
    return (
      <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
        <div className="w-24 h-24 border-4 border-red-900 border-t-red-500 rounded-full animate-spin"></div>
        <div className="absolute mt-32 font-mono text-red-500 animate-pulse">REBOOTING SYSTEM...</div>
      </div>
    );
  }

  return null;
};

export default GlitchOverlay;