import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';

import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-2xl font-serif tracking-widest cursor-pointer ${isScrolled ? 'text-[#1B3022]' : 'text-white'}`}
          >
            LUMINA
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex space-x-10 text-sm font-medium tracking-wider uppercase ${
          isScrolled ? 'text-[#1B3022]' : 'text-white'
        }`}>
          {['Shop', 'Collections', 'Rituals', 'About'].map((item, idx) => (
            <Link key={item} href={`/${item.toLowerCase()}`}>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="hover:text-[#C5A059] transition-colors relative group cursor-pointer"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C5A059] transition-all group-hover:w-full" />
              </motion.div>
            </Link>
          ))}
        </div>

        <div className={`flex items-center space-x-6 ${isScrolled ? 'text-[#1B3022]' : 'text-white'}`}>
          <Search 
            className="w-5 h-5 cursor-pointer hover:text-[#C5A059] transition-colors" 
            onClick={() => alert('Search functionality coming soon!')}
          />
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="relative cursor-pointer"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C5A059] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full leading-none">
                {cartCount}
              </span>
            )}
          </motion.div>
          <Menu 
            className="md:hidden w-6 h-6 cursor-pointer" 
            onClick={() => setIsMobileMenuOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed inset-0 bg-[#1B3022] z-[60] flex flex-col items-center justify-center space-y-8 text-white text-2xl font-serif"
          >
            <X 
              className="absolute top-6 right-6 w-8 h-8 cursor-pointer" 
              onClick={() => setIsMobileMenuOpen(false)}
            />
            {['Shop', 'Collections', 'Rituals', 'About'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)}>
                <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer">
                  {item}
                </motion.div>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
