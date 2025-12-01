import React from 'react';
import { ThemeMode } from '../types';

interface ContactProps {
  onFolkloreClick: () => void;
  theme: ThemeMode;
}

const Contact: React.FC<ContactProps> = ({ onFolkloreClick, theme }) => {
  const isClean = theme === 'clean';
  const isFolklore = theme === 'folklore';

  let textColor = 'text-white';
  if (isClean) textColor = 'text-clean-text';
  if (isFolklore) textColor = 'text-folklore-text';

  let borderColor = 'border-white';
  if (isClean) borderColor = 'border-clean-text';
  if (isFolklore) borderColor = 'border-folklore-text';

  let buttonBorder = 'border-white hover:bg-white hover:text-black';
  if (isClean) buttonBorder = 'border-clean-text hover:bg-clean-text hover:text-clean-bg';
  if (isFolklore) buttonBorder = 'border-folklore-text hover:bg-folklore-text hover:text-folklore-bg';

  const displayFont = isFolklore ? 'font-folklore italic' : 'font-display';

  return (
    <footer className={`p-8 md:p-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-10 min-h-[50vh] ${borderColor} border-t reveal`}>
      <div className="space-y-8 max-w-lg">
        <h2 className={`text-5xl md:text-7xl ${displayFont} font-bold uppercase ${textColor}`}>
          Let's Talk
        </h2>
        
        <div className="space-y-4">
          <a 
            href="mailto:wiandisaputra1@gmail.com" 
            className={`block text-xl md:text-2xl font-mono hover:underline ${textColor}`}
          >
            wiandisaputra1@gmail.com
          </a>
          
          <div className="flex gap-4">
            <a 
              href="#" 
              className={`px-6 py-2 border ${buttonBorder} transition-all uppercase font-bold text-sm`}
            >
              Instagram
            </a>
            <a 
              href="#" 
              className={`px-6 py-2 border ${buttonBorder} transition-all uppercase font-bold text-sm`}
            >
              Twitter
            </a>
          </div>
        </div>
      </div>

      <div className={`text-right w-full md:w-auto ${textColor}`}>
        <p className="font-sans text-sm tracking-widest uppercase mb-2 opacity-50">Based in Indonesia</p>
        <div className={`${displayFont} font-bold text-lg select-none`}>
          &copy; 2024{' '}
          <span 
            onClick={onFolkloreClick} 
            className="cursor-pointer hover:underline decoration-wavy underline-offset-4"
          >
            Wiandi Saputra
          </span>
        </div>
        
        {isClean && (
          <div className="mt-8 italic font-serif text-sm opacity-80 animate-pulse">
            "Now that I'm clean, I'm never gonna risk it." <br/> - Clean - Taylor Swift
          </div>
        )}

        {isFolklore && (
          <div className="mt-8 italic font-folklore text-lg opacity-80 animate-pulse">
             Folklore Theme Active
          </div>
        )}
      </div>
    </footer>
  );
};

export default Contact;