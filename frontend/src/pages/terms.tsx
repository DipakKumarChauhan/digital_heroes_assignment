import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">Standard</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1B3022]">Terms of Service</h1>
        </motion.div>

        <div className="prose prose-stone max-w-none text-gray-600 leading-relaxed space-y-8">
          <p>By using the Lumina Skincare website, you agree to the following terms and conditions.</p>
          
          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">1. Intellectual Property</h2>
            <p>
              All content, including imagery, branding, and formulations, are the exclusive property of Lumina Skincare. Unauthorized use is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">2. Product Use</h2>
            <p>
              Our products are intended for external cosmetic use only. Always follow the instructions provided on the packaging and consult with a dermatologist for specific skin concerns.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">3. Governing Law</h2>
            <p>
              These terms are governed by the laws of the jurisdiction in which Lumina Skincare is registered.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default TermsPage;
