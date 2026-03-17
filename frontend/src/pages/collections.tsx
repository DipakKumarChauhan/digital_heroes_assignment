import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const COLLECTIONS = [
  {
    title: "The Radiance Set",
    description: "A transformative 3-step ritual for glowing, hydrated skin.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
    price: "$120"
  },
  {
    title: "The Detox Ritual",
    description: "Purify and refine with our mineral-rich clay-based collection.",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8",
    price: "$98"
  },
  {
    title: "Eternal Youth Series",
    description: "Advanced anti-aging solutions powered by resilient plant stem cells.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03",
    price: "$210"
  }
];

const Collections = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <header className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C5A059] uppercase tracking-[0.3em] text-sm mb-4 block font-bold"
          >
            Curated Experiences
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif text-[#1B3022]">Exclusive Collections</h1>
        </header>

        <div className="space-y-32">
          {COLLECTIONS.map((collection, idx) => (
            <motion.div 
              key={collection.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 md:gap-24 items-center`}
            >
               <div className="flex-1 space-y-8">
                  <h2 className="text-4xl md:text-6xl font-serif text-[#1B3022] leading-tight">{collection.title}</h2>
                  <p className="text-gray-600 text-lg leading-relaxed">{collection.description}</p>
                  <p className="text-3xl font-serif text-[#C5A059]">{collection.price}</p>
                  <button className="bg-[#1B3022] text-white px-10 py-4 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#C5A059] transition-all duration-500">
                    Discover Collection
                  </button>
               </div>
               <div className="flex-1 relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group">
                  <img 
                    src={collection.image} 
                    alt={collection.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Collections;
