import React from 'react';
import { motion } from 'framer-motion';

const storyLines = [
  { year: "2018", title: "முதல் சந்திப்பு", text: "மழையில் ஒரு சிறிய காபி கடையில் சந்தித்தோம். ஒரு குடை எங்கள் காதலை தொடங்கியது." },
  { year: "2020", title: "பயணம் தொடங்குகிறது", text: "ஐரோப்பாவில் பயணம் செய்தபோது, நாங்கள் ஒன்றாக வாழ விரும்பினோம்." },
  { year: "2022", title: "புதிய அத்தியாயம்", text: "நாங்கள் எங்கள் முதல் வீட்டிற்கு குடிபெயர்ந்தோம்." },
  { year: "2023", title: "திருமண விருப்பம்", text: "நட்சத்திரங்கள் நிறைந்த வானத்தின் கீழ், சம்மதம் தெரிவிக்கப்பட்டது." }
];

const LoveStory = () => {
  return (
    <section className="py-24 relative bg-dark">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">எங்கள் காதல் கதை</h2>
          <div className="h-[2px] w-24 bg-gold mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-[1px] h-full bg-gold/30 hidden md:block"></div>

          {storyLines.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`flex flex-col md:flex-row items-center justify-between mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-5/12 hidden md:block"></div>
              
              {/* Timeline Dot */}
              <div className="w-6 h-6 rounded-full bg-gold z-10 hidden md:flex items-center justify-center mb-4 md:mb-0 shadow-[0_0_15px_rgba(212,175,55,0.6)]">
                <div className="w-2 h-2 rounded-full bg-dark"></div>
              </div>

              <div className="w-full md:w-5/12 glass p-8 rounded-2xl border border-gold/20 hover:border-gold/60 transition-colors duration-500">
                <span className="text-gold font-sans font-bold tracking-widest text-sm mb-2 block">{item.year}</span>
                <h3 className="text-2xl font-serif text-white mb-3">{item.title}</h3>
                <p className="text-gray-300 font-light leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Hearts/Glow */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-rose/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-gold/10 rounded-full blur-[100px] pointer-events-none"></div>
    </section>
  );
};

export default LoveStory;
