'use client';

import { motion } from 'framer-motion';
import { useState, useRef } from 'react';

const logos = [
  { src: '/AGG-logo.png', alt: 'Arnall Golden Gregory LLP' },
  { src: '/teksystem_.png', alt: 'TEKsystems' },
  { src: '/Globant_Logo.svg.png', alt: 'Globant' },
  { src: '/Logo_of_Midland_Bank.svg.png', alt: 'Midland Bank' },
  { src: '/hexaware_.png', alt: 'Hexaware' },
  { src: '/mP__Io_g.png', alt: 'R Systems' },
  { src: '/T_Systems_logo_rgb_p.png', alt: 'T-Systems' },
  { src: '/TECHM.NS_BIG-281ab5b9.png', alt: 'Tech Mahindra' },
  { src: '/UMBC-vertical-logo-CMYK-on-black.png', alt: 'UMBC' },
  { src: '/UST_(company)_Logo.svg.png', alt: 'UST' },
  { src: '/Wesleyan_University_logo.svg.png', alt: 'Wesleyan University' },
  { src: '/zensar-technologies-1200px-logo.png', alt: 'ZenSar Technologies' },
];

export function MarqueeSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const touchStartX = useRef(0);

  const duplicatedLogos = [...logos, ...logos, ...logos];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsTouch(true);
    setIsPaused(true);
  };

  const handleTouchEnd = () => {
    setIsTouch(false);
    setIsPaused(false);
  };

  return (
    <section className="bg-white overflow-hidden flex flex-col justify-center py-12">
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            className="flex gap-16 items-center py-6"
            animate={{
              x: isPaused ? undefined : [0, -2000],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 40,
                ease: 'linear',
              },
            }}
          >
            {duplicatedLogos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 group flex items-center justify-center"
                style={{ width: '160px', height: '60px' }}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="max-h-[50px] max-w-[150px] mx-auto transition-transform duration-300 group-hover:scale-110 object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
