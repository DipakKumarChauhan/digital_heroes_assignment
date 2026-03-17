import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasClosed = localStorage.getItem('newsletter_closed');
      if (!hasClosed) setIsOpen(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('newsletter_closed', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white max-w-2xl w-full rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
          >
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-white transition-colors"
            >
              <X className="w-4 h-4 text-[#1B3022]" />
            </button>

            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03" 
                alt="Lumina Ritual" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:w-1/2 p-10 flex flex-col justify-center text-center">
              <span className="text-[#C5A059] uppercase tracking-[0.2em] text-[10px] font-bold mb-4 block">The Botanical Circle</span>
              <h2 className="text-3xl font-serif text-[#1B3022] mb-4">15% Off Your First Ritual</h2>
              <p className="text-gray-500 text-sm mb-8 leading-relaxed">
                Join our community to receive exclusive wellness insights, early collection access, and a welcome gift.
              </p>
              
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full border-b border-gray-200 py-3 text-sm focus:outline-none focus:border-[#C5A059] transition-colors"
                />
                <button 
                  onClick={closePopup}
                  className="w-full bg-[#1B3022] text-white py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#2a4531] transition-colors"
                >
                  Join Us
                </button>
              </div>
              <button 
                onClick={closePopup}
                className="mt-4 text-[10px] text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors"
              >
                No thank you
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default NewsletterPopup;
