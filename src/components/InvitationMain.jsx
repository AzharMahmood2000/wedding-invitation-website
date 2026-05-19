import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const InvitationMain = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set wedding date
    const weddingDate = new Date('2026-05-29T11:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const difference = weddingDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flipAnimation = {
    initial: { rotateX: 90, opacity: 0 },
    animate: { rotateX: 0, opacity: 1 },
    transition: { duration: 0.8, type: "spring", stiffness: 100 }
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center pt-20 pb-32">
      {/* Background - Rich Hindu Theme (pure CSS, no external images) */}
      <div className="absolute inset-0 z-0 bg-dark">
        {/* Layered radial gradients for a rich, warm temple glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(122,19,21,0.6)_0%,transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(212,175,55,0.08)_0%,transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_40%)]"></div>
      </div>

      <div className="z-10 container mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <p className="text-gold tracking-widest uppercase text-sm md:text-base mb-4 font-sans">அன்புடையீர்</p>
          <h2 className="text-3xl sm:text-4xl md:text-7xl font-serif text-white mb-4 md:mb-6 leading-tight">V. சிவமூர்த்தி <span className="text-gold">&</span> R. ஸ்ரீபிரியா</h2>
          <p className="text-gray-300 font-light text-base md:text-xl max-w-2xl mx-auto mb-10 md:mb-16 px-2">
            எமது இல்லத்தில் நடைபெறும் விவாகபதிவு வைபவத்திற்கு அன்புடன் அழைக்கின்றோம்.
          </p>
        </motion.div>

        {/* Date and Time */}
        <motion.div 
          className="glass p-6 md:p-8 lg:p-12 rounded-2xl md:rounded-3xl max-w-4xl mx-auto border border-gold/20 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Decorative Corner Elements */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-gold/40"></div>
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-gold/40"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-gold/40"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-gold/40"></div>

          <h3 className="text-xl sm:text-2xl md:text-4xl font-serif text-gold mb-3 md:mb-4 leading-tight">வெள்ளிக்கிழமை, 29 மே 2026</h3>
          <p className="text-base md:text-2xl text-white mb-6 md:mb-8 font-light">காலை 11:00 மணி முதல் மாலை 5:00 மணி வரை</p>
          
          <div className="h-[1px] w-24 bg-gold mx-auto mb-10"></div>

          {/* Countdown Timer */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-8">
            {Object.entries(timeLeft).map(([unit, value], idx) => {
              const unitTranslations = { days: 'நாட்கள்', hours: 'மணிநேரம்', minutes: 'நிமிடம்', seconds: 'வினாடி' };
              return (
              <motion.div 
                key={unit}
                {...flipAnimation}
                transition={{ delay: 1 + idx * 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-20 md:w-24 md:h-28 glass rounded-xl flex items-center justify-center border border-white/10 shadow-lg mb-2 md:mb-3">
                  <span className="text-3xl md:text-5xl font-serif text-gold">{value.toString().padStart(2, '0')}</span>
                </div>
                <span className="text-xs md:text-sm uppercase tracking-widest text-gray-400">{unitTranslations[unit]}</span>
              </motion.div>
            )})}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvitationMain;
