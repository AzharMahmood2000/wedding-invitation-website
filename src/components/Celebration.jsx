import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Celebration = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate static confetti particles
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 10 + 5,
      color: ['#d4af37', '#ffffff', '#f4c2c2'][Math.floor(Math.random() * 3)],
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden py-16 md:py-0" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0505 25%, #0d0d0d 50%, #0a0808 75%, #050505 100%)' }}>
      {/* Rich Warm Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.12)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(153,0,0,0.15)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.06)_0%,transparent_40%)]"></div>

      {/* Animated Festive Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              opacity: 0.8
            }}
            animate={{
              y: [0, -120, 80],
              x: [0, Math.random() * 60 - 30, Math.random() * 60 - 30],
              rotate: [0, 360],
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.5]
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="z-10 text-center px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          <h2 className="text-3xl sm:text-5xl md:text-8xl font-serif text-white mb-4 md:mb-6 text-shadow leading-tight">
            தங்கள்
            <br />
            <span className="text-gold italic text-2xl sm:text-4xl md:text-7xl">நல்வரவை நாடும்</span>
          </h2>
          
          <div className="h-[2px] w-40 mx-auto mb-8 bg-gradient-to-r from-transparent via-gold to-transparent"></div>

          {/* Two Important Contacts */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-center items-center mb-10 max-w-4xl mx-auto">
            {/* Contact 1 */}
            <div className="rounded-2xl p-5 md:p-8 w-full md:w-1/2 text-center border border-gold/40 shadow-[0_0_25px_rgba(212,175,55,0.15)]" style={{ background: 'linear-gradient(145deg, rgba(212,175,55,0.1), rgba(153,0,0,0.08))' }}>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white mb-2 leading-tight">திருமதி. G. விஜயலெட்சுமி</h3>
              <p className="text-sm md:text-base text-gray-300 font-light mb-2">8ம் கட்டை, வைக்கும்புரை படல்கும்புர</p>
              <a href="tel:0743200237" className="inline-block text-gold text-lg md:text-xl font-semibold tracking-wider hover:text-white transition-colors border-b border-gold/30 pb-1">📞 074-3200237</a>
            </div>

            {/* Contact 2 */}
            <div className="rounded-2xl p-5 md:p-8 w-full md:w-1/2 text-center border border-gold/40 shadow-[0_0_25px_rgba(212,175,55,0.15)]" style={{ background: 'linear-gradient(145deg, rgba(212,175,55,0.1), rgba(153,0,0,0.08))' }}>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif text-white mb-2 leading-tight">திருமதி. S. பிரதீபா</h3>
              <p className="text-sm md:text-base text-gray-300 font-light mb-2">பாராவிலை தோட்டம், கும்புக்கன, மொனராக</p>
              <a href="tel:0766554314" className="inline-block text-gold text-lg md:text-xl font-semibold tracking-wider hover:text-white transition-colors border-b border-gold/30 pb-1">📞 076-6554314</a>
            </div>
          </div>
          
          {/* Family List */}
          <p className="text-sm sm:text-base md:text-2xl font-serif text-[#D4AF37] leading-relaxed max-w-3xl mx-auto px-2 md:px-4 drop-shadow-md mb-10">
            தாய்மாமாமார், மாமாமார், மாமிமார், பெரியப்பாமார், பெரியம்மாமார், சித்தப்பாமார், சித்திமார், சகோதர, சகோதரிகள், மைத்துனர்மார், மைத்துனிமார், தாத்தா, பாட்டிமார், உற்றார், உறவினர்கள்
          </p>

          {/* Blessing */}
          <motion.p 
            className="text-base md:text-xl text-white/60 font-light italic font-serif"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
          >
            🙏 அன்புடன் வருக 🙏
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Celebration;
