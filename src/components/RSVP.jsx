import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const RSVP = () => {
  const [formData, setFormData] = useState({
    name: '',
    guests: '1',
    attending: 'yes'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <section className="py-24 relative bg-[url('https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-fixed bg-center">
      <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">பதிலளிக்கவும்</h2>
            <p className="text-gold uppercase tracking-widest text-sm">தயவுசெய்து செப்டம்பர் 1ம் தேதிக்கு முன் பதிலளிக்கவும்</p>
          </div>

          <div className="glass p-8 md:p-12 rounded-3xl border border-gold/30 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -50 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-white text-sm uppercase tracking-wider mb-2 font-light">முழு பெயர்</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors"
                      placeholder="உதாரணம்: முருகன் & வள்ளி"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white text-sm uppercase tracking-wider mb-2 font-light">விருந்தினர்களின் எண்ணிக்கை</label>
                      <select 
                        value={formData.guests}
                        onChange={(e) => setFormData({...formData, guests: e.target.value})}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                      >
                        {[1,2,3,4,5].map(num => (
                          <option key={num} value={num} className="bg-dark text-white">{num}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white text-sm uppercase tracking-wider mb-2 font-light">கலந்து கொள்வீர்களா?</label>
                      <select 
                        value={formData.attending}
                        onChange={(e) => setFormData({...formData, attending: e.target.value})}
                        className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold transition-colors appearance-none"
                      >
                        <option value="yes" className="bg-dark text-white">மகிழ்ச்சியுடன் வருவேன்</option>
                        <option value="no" className="bg-dark text-white">வர இயலாது</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 mt-8 bg-gold text-dark font-serif text-xl rounded-lg hover:bg-white hover:text-gold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                  >
                    அனுப்பவும்
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto border-2 border-gold rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(212,175,55,0.5)]">
                    <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-3xl font-serif text-white mb-2">நன்றி!</h3>
                  <p className="text-gray-300 font-light">உங்கள் பதில் பதிவு செய்யப்பட்டது.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVP;
