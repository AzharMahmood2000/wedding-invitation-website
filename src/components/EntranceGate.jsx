import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import newImage from '../../new.jpg';

const EntranceGate = ({ onOpen }) => {
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);
  const centerTextRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Generate petals
    const container = containerRef.current;
    if (container) {
      for (let i = 0; i < 30; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.animationDuration = `${Math.random() * 3 + 4}s`;
        petal.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(petal);
      }
    }

    // Auto open after a short delay or allow tap
    const tl = gsap.timeline({ delay: 1, onComplete: () => {
      setTimeout(onOpen, 500); // Wait for zoom effect
    }});

    tl.to(centerTextRef.current, {
      opacity: 0,
      scale: 1.5,
      duration: 1,
      ease: 'power2.inOut'
    })
    .to(leftGateRef.current, {
      xPercent: -100,
      duration: 2,
      ease: 'power3.inOut'
    }, "-=0.5")
    .to(rightGateRef.current, {
      xPercent: 100,
      duration: 2,
      ease: 'power3.inOut'
    }, "-=2")
    .to(containerRef.current, {
      scale: 1.5,
      opacity: 0,
      duration: 1.5,
      ease: 'power2.in'
    }, "-=1.5");

    return () => {
      tl.kill();
    };
  }, [onOpen]);

  return (
    <div ref={containerRef} className="w-full h-screen relative overflow-hidden bg-black flex">
      {/* Left Gate - Beautiful Temple Door Design */}
      <div 
        ref={leftGateRef} 
        className="w-1/2 h-full bg-gradient-to-br from-[#7a1315] to-[#400708] border-r-[10px] border-[#D4AF37] shadow-[10px_0_40px_rgba(0,0,0,0.9)] z-20 flex justify-end items-center relative overflow-hidden"
      >
        {/* Wood grain overlay */}
        <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(90deg,transparent,transparent_20px,rgba(0,0,0,0.1)_20px,rgba(0,0,0,0.1)_40px)]"></div>
        {/* Gold studs */}
        <div className="absolute right-4 md:right-8 top-0 bottom-0 flex flex-col justify-around py-16 md:py-20 z-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] shadow-[2px_2px_5px_rgba(0,0,0,0.5)] border border-[#8B6508]"></div>
          ))}
        </div>
        <div className="w-8 h-full bg-gradient-to-r from-transparent to-black/70 absolute right-0 z-0"></div>
      </div>
      
      {/* Right Gate - Beautiful Temple Door Design */}
      <div 
        ref={rightGateRef} 
        className="w-1/2 h-full bg-gradient-to-bl from-[#7a1315] to-[#400708] border-l-[10px] border-[#D4AF37] shadow-[-10px_0_40px_rgba(0,0,0,0.9)] z-20 flex justify-start items-center relative overflow-hidden"
      >
        {/* Wood grain overlay */}
        <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(90deg,transparent,transparent_20px,rgba(0,0,0,0.1)_20px,rgba(0,0,0,0.1)_40px)]"></div>
        {/* Gold studs */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 flex flex-col justify-around py-16 md:py-20 z-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] shadow-[2px_2px_5px_rgba(0,0,0,0.5)] border border-[#8B6508]"></div>
          ))}
        </div>
        <div className="w-8 h-full bg-gradient-to-l from-transparent to-black/70 absolute left-0 z-0"></div>
      </div>

      {/* Center Seal */}
      <div ref={centerTextRef} className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none drop-shadow-[0_0_30px_rgba(212,175,55,0.7)]">
        {/* Glow behind the seal */}
        <div className="absolute inset-0 bg-[#D4AF37] opacity-10 blur-3xl rounded-full scale-150"></div>
        
        <div className="w-36 h-36 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full border-[4px] md:border-[6px] border-[#D4AF37] flex items-center justify-center bg-white overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.8)] relative z-10">
           <img src={newImage} alt="Center Image" className="w-full h-full object-cover" />
           {/* Subtle inner shadow for depth */}
           <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.4)] pointer-events-none"></div>
        </div>
        <p className="mt-4 md:mt-8 text-lg md:text-3xl font-serif text-[#D4AF37] tracking-widest font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] z-10 px-4 text-center"> ஓம் கண கணபதியே நமஹ</p>
      </div>
    </div>
  );
};

export default EntranceGate;
