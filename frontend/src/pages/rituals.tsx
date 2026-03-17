import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const RITUALS = [
  {
    title: "Morning Glow Routine",
    time: "10 mins",
    description: "Start your day with gentle hydration and vitamin-rich protection.",
    image: "https://images.unsplash.com/photo-1594411475713-39f1143ab7be"
  },
  {
    title: "Midnight Recovery Ritual",
    time: "15 mins",
    description: "Deep repair and nourishment while you sleep with botanical extracts.",
    image: "https://images.unsplash.com/photo-1556229151-143fcd085600"
  },
  {
    title: "Weekend Spa Immersion",
    time: "45 mins",
    description: "A full sensorial experience to detoxify and rejuvenate mind and skin.",
    image: "https://images.unsplash.com/photo-1570197711456-6186a9fd362c"
  }
];

const Rituals = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C5A059] uppercase tracking-[0.3em] text-sm mb-4 block font-bold"
          >
            Wellness Guides
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif text-[#1B3022] mb-8">Skin Rituals</h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            Skincare is more than a routine—it's a moment of reflection and deep-rooted wellness. Explore our curated rituals designed to harmonize your skin and spirit.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {RITUALS.map((ritual, idx) => (
            <motion.div 
              key={ritual.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-50 flex flex-col h-full"
            >
               <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={ritual.image} 
                    alt={ritual.title} 
                    className="w-full h-full object-cover"
                  />
               </div>
               <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[#C5A059] font-bold tracking-widest text-[10px] uppercase">{ritual.time}</span>
                    <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full" />
                  </div>
                  <h2 className="text-2xl font-serif text-[#1B3022] mb-4">{ritual.title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">{ritual.description}</p>
                  <button className="text-[#1B3022] font-bold tracking-widest text-xs uppercase border-b border-[#1B3022] self-start pb-1 hover:text-[#C5A059] hover:border-[#C5A059] transition-all">
                    Read Ritual
                  </button>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Rituals;
