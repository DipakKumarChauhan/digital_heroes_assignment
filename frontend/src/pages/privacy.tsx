import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const PrivacyPage = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">Policy</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1B3022]">Privacy Policy</h1>
        </motion.div>

        <div className="prose prose-stone max-w-none text-gray-600 leading-relaxed space-y-8">
          <p>Last Updated: March 2026</p>
          
          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">1. Information We Collect</h2>
            <p>
              At Lumina, we prioritize your privacy. We collect information you provide directly to us (name, email, shipping address) when you make a purchase or sign up for our newsletter.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">2. How We Use Your Data</h2>
            <p>
              Your data is used solely to process orders, improve our botanical formulations, and communicate ritual updates. We never sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">3. Security</h2>
            <p>
              We implement industry-standard encryption to protect your data during transmission and storage. All payments are processed through secure, PCI-compliant partners.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#1B3022]">4. Your Rights</h2>
            <p>
              You have the right to access, correct, or delete your personal data at any time. Simply contact us at privacy@lumina.com.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default PrivacyPage;
