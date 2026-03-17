import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* ... existing dynamic background ... */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-[#1B3022]/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80" 
          alt="Premium Skincare"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#C5A059] uppercase tracking-[0.3em] text-sm mb-4 block font-medium"
        >
          Inner Radiance, Outer Glow
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif text-white mb-8 leading-tight"
        >
          The Science of <br /> 
          <span className="italic">Luminescence</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <Link href="/shop">
            <button className="bg-[#C5A059] text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white hover:text-[#1B3022] transition-all duration-500 shadow-xl">
              Shop Collection
            </button>
          </Link>
          <Link href="/about">
            <button className="border border-white/30 text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-white/10 transition-all duration-500 backdrop-blur-sm">
              Our Story
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Aesthetic Elements */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-px h-20 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
