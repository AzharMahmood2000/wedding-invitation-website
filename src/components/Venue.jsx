import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock } from 'lucide-react';

const Venue = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div>
              <h2 className="text-2xl sm:text-4xl md:text-6xl font-serif text-white mb-4 leading-tight">வைபவம் நடைபெறும் இடம்</h2>
              <div className="h-[2px] w-24 bg-gold mb-8"></div>
            </div>

            <div className="glass p-5 md:p-8 rounded-2xl space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl font-serif text-gold">எமது இல்லம்</h3>
              
              <div className="space-y-3 md:space-y-4 text-gray-300 font-light text-base md:text-lg">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-gold shrink-0 mt-1" />
                  <p>பாராவிலை தோட்டம்<br/>மொனராகலை</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <Calendar className="w-6 h-6 text-gold shrink-0" />
                  <p>வெள்ளிக்கிழமை, 29 மே 2026</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 text-gold shrink-0" />
                  <p>காலை 11:00 மணி முதல் மாலை 5:00 மணி வரை</p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <p className="text-sm italic text-gray-400 mb-6">மணமக்களை ஆசீர்வதிப்பதோடு, தொடர்ந்து நடைபெறும் விருந்துபசாரத்திலும் கலந்து சிறப்பிக்குமாறு அன்புடன் அழைக்கின்றோம்.</p>
                
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-dark font-semibold rounded-full hover:bg-white hover:text-gold transition-colors duration-300"
                >
                  <MapPin className="w-4 h-4" />
                  வழித்தடம்
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full lg:w-1/2 h-[300px] md:h-[500px] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl relative group"
          >
            {/* Animated Pin overlay */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
            >
              <div className="text-gold bg-dark/80 p-3 rounded-full backdrop-blur-md border border-gold/30">
                <MapPin className="w-8 h-8" />
              </div>
            </motion.div>

            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126600.99268800537!2d81.28637731766649!3d6.874400490799757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae4608c02882a87%3A0xc392e245a1c0d51f!2sMonaragala%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) hue-rotate(180deg) opacity(0.8)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="group-hover:filter-none transition-all duration-1000"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Venue;
