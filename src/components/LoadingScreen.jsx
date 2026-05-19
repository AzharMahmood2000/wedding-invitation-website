import React from 'react';
import { motion } from 'framer-motion';
import ganeshaVector from '../../ganesh-for-chaturthi-festival-free-vector.jpg';

const LoadingScreen = ({ onEnter }) => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center relative overflow-hidden bg-dark">
      {/* Background Cinematic Glow */}
      <div className="absolute inset-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_60%)] z-0"></div>
      
      {/* Cinematic Glowing Particles (Fireflies/Aura) */}
      <div className="absolute inset-0 z-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: '#D4AF37',
              boxShadow: '0 0 15px 2px rgba(212,175,55,0.6)',
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
            }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: Math.random() * 0.5 + 0.1
            }}
            animate={{
              y: [null, Math.random() * -100 - 50],
              x: [null, `calc(${Math.random() * 100}vw)`],
              opacity: [null, Math.random() * 0.8 + 0.4, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>


      <div className="z-10 text-center flex flex-col items-center px-6">
        {/* Lord Ganesha Image on Loading Screen */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8 md:mb-10 relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-[3px] md:border-[4px] border-[#D4AF37] bg-white shadow-[0_0_30px_rgba(212,175,55,0.6)]"
        >
          <img src={ganeshaVector} alt="Ganesha" className="w-full h-full object-contain p-2" />
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gold tracking-[0.3em] uppercase text-sm mb-6 font-sans"
        >
          திருமண அழைப்பிதழ்
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="text-3xl sm:text-5xl md:text-8xl font-serif text-white text-shadow mb-4 leading-tight"
        >
          V. சிவமூர்த்தி & R. ஸ்ரீபிரியா
        </motion.h1>

        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100px" }}
          transition={{ duration: 1, delay: 2 }}
          className="h-[1px] bg-gold mb-12"
        />

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onEnter}
          className="px-6 py-3 md:px-8 md:py-3 rounded-full border border-gold text-gold font-sans uppercase tracking-widest text-sm md:text-base hover:bg-gold hover:text-dark transition-all duration-300"
        >
          உள்ளே நுழைய
        </motion.button>
      </div>
    </div>
  );
};

export default LoadingScreen;
