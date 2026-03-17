import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const FAQPage = () => {
  const faqs = [
    {
      q: "Are Lumina products suitable for sensitive skin?",
      a: "Yes, our formulations are designed with sensitivity in mind. We use biocompatible ingredients and avoid harsh synthetics, though we always recommend a patch test first."
    },
    {
      q: "Do you test on animals?",
      a: "Never. Lumina is proudly 100% cruelty-free and Leaping Bunny certified. We do not sell in regions that require animal testing."
    },
    {
      q: "When will I see results?",
      a: "While immediate hydration is common, most users see significant structural improvements (texture, tone, radiance) after 28 days—the typical duration of a skin cell turnover cycle."
    },
    {
      q: "How should I store my serums?",
      a: "To maintain potency, store your products in a cool, dry place away from direct sunlight. Our Miron glass packaging helps protect the active ingredients from UV degradation."
    }
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">Help Center</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1B3022]">Frequently Asked Questions</h1>
        </motion.div>

        <div className="space-y-12">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border-b border-gray-100 pb-8"
            >
              <h3 className="text-xl font-serif text-[#1B3022] mb-4">{faq.q}</h3>
              <p className="text-gray-600 leading-relaxed max-w-2xl">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default FAQPage;
