import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';

const ReturnsPage = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">Guarantee</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1B3022]">Returns & Exchanges</h1>
        </motion.div>

        <div className="bg-[#1B3022] text-white p-12 rounded-3xl mb-20 text-center">
          <h2 className="text-3xl font-serif mb-6">Our 30-Day Radiance Guarantee</h2>
          <p className="text-white/70 max-w-2xl mx-auto leading-relaxed">
            If you're not completely satisfied with your Lumina ritual, we offer a hassle-free return or exchange within 30 days of purchase—even if the product has been opened.
          </p>
        </div>

        <div className="space-y-12 text-gray-600">
          <section>
            <h3 className="text-2xl font-serif text-[#1B3022] mb-6">How to Initiate a Return</h3>
            <p className="leading-relaxed mb-4">
              1. Contact our support team at care@lumina.com with your order number.<br />
              2. We will provide a pre-paid shipping label for domestic returns.<br />
              3. Pack the item securely and drop it off at any authorized courier location.
            </p>
          </section>
          
          <section>
            <h3 className="text-2xl font-serif text-[#1B3022] mb-6">Refund Timeline</h3>
            <p className="leading-relaxed">
              Once we receive your return, please allow 5-7 business days for the refund to be processed back to your original payment method. You will receive an email confirmation once the transaction is complete.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-serif text-[#1B3022] mb-6">Exchanges</h3>
            <p className="leading-relaxed">
              Want to try a different serum? We offer free exchanges for any product of equal or lesser value. Just let us know which ritual you'd like to try next.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default ReturnsPage;
