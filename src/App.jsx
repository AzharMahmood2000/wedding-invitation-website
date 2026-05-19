import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music, Music2 } from 'lucide-react';
import LoadingScreen from './components/LoadingScreen';
import EntranceGate from './components/EntranceGate';
import InvitationMain from './components/InvitationMain';
import Venue from './components/Venue';
import Celebration from './components/Celebration';
import bgMusic from '../Unique Marriage Invitation   Save the date video  Enna Solla Pogirai BGM  Inspire Studio.mp3';

function App() {
  const [stage, setStage] = useState('loading'); // 'loading', 'gate', 'main'
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Using the custom imported background music
    const audio = new Audio(bgMusic);
    audio.loop = false; // We will handle looping manually
    audio.volume = 0.2; // Fixed low background volume, no user adjustment
    audioRef.current = audio;

    // Listen to timeupdate to loop only the first 60 seconds
    const handleTimeUpdate = () => {
      if (audio.currentTime >= 60) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log('Loop play failed:', e));
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleEnter = () => {
    setStage('gate');
    // Play music immediately on user click to satisfy browser autoplay rules
    if (!isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      setIsPlaying(true);
    }
  };

  const handleGateOpen = () => {
    setStage('main');
  };

  return (
    <div className="w-full min-h-screen bg-dark text-white font-sans overflow-hidden relative">
      <AnimatePresence mode="wait">
        {stage === 'loading' && (
          <motion.div key="loading" exit={{ opacity: 0, transition: { duration: 1 } }}>
            <LoadingScreen onEnter={handleEnter} />
          </motion.div>
        )}
        
        {stage === 'gate' && (
          <motion.div key="gate" exit={{ opacity: 0, transition: { duration: 1.5 } }}>
            <EntranceGate onOpen={handleGateOpen} />
          </motion.div>
        )}

        {stage === 'main' && (
          <motion.div 
            key="main" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 2 }}
            className="w-full h-full overflow-y-auto overflow-x-hidden absolute inset-0"
          >
            <InvitationMain />
            <Venue />
            <Celebration />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Music Controller */}
      {stage !== 'loading' && (
        <button 
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gold/20 glass hover:bg-gold/40 transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
        >
          {isPlaying ? (
            <Music className="w-6 h-6 text-gold animate-pulse" />
          ) : (
            <Music2 className="w-6 h-6 text-white/50" />
          )}
        </button>
      )}
    </div>
  );
}

export default App;
