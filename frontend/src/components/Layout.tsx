import React from 'react';
import Navbar from './Navbar';
import AnnouncementBar from './AnnouncementBar';
import NewsletterPopup from './NewsletterPopup';
import CartDrawer from './CartDrawer';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col">
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />
      <NewsletterPopup />
      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5 }}
        className="flex-grow pt-20"
      >
        {children}
      </motion.main>
      
      <footer className="bg-[#1B3022] text-white py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <p className="text-3xl font-serif tracking-widest mb-6">LUMINA</p>
              <p className="text-white/60 max-w-sm mb-8 leading-relaxed">
                Join our botanical community for exclusive rituals, early access to collections, and wellness insights.
              </p>
              <div className="flex gap-4">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="bg-transparent border-b border-white/30 py-2 w-full focus:outline-none focus:border-[#C5A059] transition-colors"
                />
                <button className="text-sm font-bold tracking-widest uppercase text-[#C5A059]">Join</button>
              </div>
            </div>
            <div>
              <p className="font-bold tracking-widest uppercase text-xs mb-6 text-[#C5A059]">Explore</p>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link href="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="/collections" className="hover:text-white transition-colors">Collections</Link></li>
                <li><Link href="/rituals" className="hover:text-white transition-colors">Rituals</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-bold tracking-widest uppercase text-xs mb-6 text-[#C5A059]">Support</p>
              <ul className="space-y-4 text-sm text-white/60">
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10 text-[10px] font-bold tracking-[0.2em] uppercase text-white/30">
            <p>© 2026 Lumina Skincare. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#">Instagram</a>
              <a href="#">Pinterest</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
