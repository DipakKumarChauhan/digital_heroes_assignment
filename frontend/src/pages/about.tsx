import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-sm mb-4 block font-bold">Our Philosophy</span>
            <h1 className="text-5xl md:text-7xl font-serif text-[#1B3022] mb-8 leading-tight">Born from <br /> <span className="italic">Botanical Wisdom</span></h1>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg">
              Lumina was founded on a simple belief: skin health is a reflection of intentional care and the purity of the ingredients we use.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              We travel the globe to source the most potent, sustainably harvested botanicals, merging them with advanced biotechnology to create formulas that resonate with your skin's natural rhythm.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
          >
             <img 
               src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80" 
               alt="About Lumina" 
               className="w-full h-full object-cover"
             />
          </motion.div>
        </div>

        <div className="bg-[#1B3022] text-white rounded-[3rem] p-12 md:p-24 text-center">
            <h2 className="text-3xl md:text-5xl font-serif mb-12">Transparency & Ethics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div>
                  <h3 className="text-[#C5A059] font-bold tracking-widest uppercase mb-4">Cruelty Free</h3>
                  <p className="text-white/60 text-sm">We never test on animals and ensure all our suppliers follow the same rigorous ethical standards.</p>
               </div>
               <div>
                  <h3 className="text-[#C5A059] font-bold tracking-widest uppercase mb-4">Sustainably Sourced</h3>
                  <p className="text-white/60 text-sm">Our packaging is 100% recyclable, and our ingredients are harvested with respect for biodiversity.</p>
               </div>
               <div>
                  <h3 className="text-[#C5A059] font-bold tracking-widest uppercase mb-4">Scientifically Proven</h3>
                  <p className="text-white/60 text-sm">Every formula undergoes rigorous clinical testing to ensure safety and superior efficacy.</p>
               </div>
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
