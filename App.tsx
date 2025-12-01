import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import GlitchOverlay from './components/GlitchOverlay';
import { ThemeMode, GlitchStage } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>('default');
  const [glitchStage, setGlitchStage] = useState<GlitchStage>('none');

  // Handle Clean Mode Toggle (Profile Picture)
  const toggleCleanMode = () => {
    if (glitchStage !== 'none') return; 
    setTheme(prev => prev === 'clean' ? 'default' : 'clean');
  };

  // Handle Folklore Mode Toggle (Footer Name)
  const toggleFolkloreMode = () => {
    if (glitchStage !== 'none') return;
    setTheme(prev => prev === 'folklore' ? 'default' : 'folklore');
  };

  // Trigger Glitch Sequence
  const triggerGlitch = () => {
    if (theme !== 'default') return; // Only from default mode
    
    setGlitchStage('chaos');
    
    // Stage 1: Chaos for 20s
    setTimeout(() => {
      setGlitchStage('404');
    }, 20000);
  };

  // Handle 404 Click
  const handle404Click = () => {
    setGlitchStage('loading');
    
    // Stage 3: Loading for 15s
    setTimeout(() => {
      setGlitchStage('reboot');
      setTheme('future');
      
      // Stage 4: Future Theme (Reboot) for 10s
      setTimeout(() => {
        setTheme('default');
        setGlitchStage('none');
      }, 10000);
    }, 15000);
  };

  // Determine styles based on theme
  const getThemeClasses = () => {
    if (theme === 'clean') return 'bg-clean-bg text-clean-text';
    if (theme === 'folklore') return 'bg-folklore-bg text-folklore-text font-folklore';
    if (theme === 'future') return 'bg-future-bg text-future-text';
    return 'bg-black text-white';
  };

  // Scroll Animation Observer
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [theme, glitchStage]);

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${getThemeClasses()}`}>
      {/* Glitch Overlay System */}
      <GlitchOverlay stage={glitchStage} on404Click={handle404Click} />

      {/* Main Content Logic */}
      {glitchStage === 'reboot' ? (
        // REBOOT / COMING SOON SCREEN
        <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center font-display animate-fade-in reveal">
          <h1 className="text-4xl md:text-8xl font-bold mb-4">2026 GALLERY</h1>
          <p className="text-xl md:text-2xl font-sans tracking-widest">COMING SOON</p>
        </div>
      ) : (
        // NORMAL APP CONTENT
        glitchStage === 'none' || glitchStage === 'chaos' ? (
          <main className={glitchStage === 'chaos' ? 'filter hue-rotate-90 invert' : ''}>
            <Hero />
            <About onProfileClick={toggleCleanMode} theme={theme} />
            <Gallery onTriggerGlitch={triggerGlitch} theme={theme} />
            <Contact onFolkloreClick={toggleFolkloreMode} theme={theme} />
          </main>
        ) : null
      )}
    </div>
  );
};

export default App;