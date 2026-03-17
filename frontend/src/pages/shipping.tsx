import React from 'react';
import Layout from '../components/Layout';
import { motion } from 'framer-motion';
import { Truck, Globe, Clock } from 'lucide-react';

const ShippingPage = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">Logistics</span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#1B3022]">Shipping Information</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-[#F9F9F9] rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
              <Truck />
            </div>
            <h3 className="font-serif text-lg">Free Shipping</h3>
            <p className="text-sm text-gray-500">On all orders over $75 within the continental US.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-[#F9F9F9] rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
              <Globe />
            </div>
            <h3 className="font-serif text-lg">Worldwide</h3>
            <p className="text-sm text-gray-500">We ship to over 50 countries with carbon-neutral delivery.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-[#F9F9F9] rounded-full flex items-center justify-center mx-auto text-[#C5A059]">
              <Clock />
            </div>
            <h3 className="font-serif text-lg">Fast Handling</h3>
            <p className="text-sm text-gray-500">Orders placed before 2 PM EST ship the same business day.</p>
          </div>
        </div>

        <div className="prose prose-stone max-w-none text-gray-600 leading-relaxed space-y-6">
          <p>
            At Lumina, we believe the journey of your product should be as premium as the product itself. 
            All orders are hand-packed in our eco-friendly, FSC-certified packaging to ensure they arrive in pristine condition.
          </p>
          <h4 className="text-[#1B3022] font-serif text-xl">Standard Rates</h4>
          <ul className="list-disc pl-6 space-y-2">
            <li>Domestic (US): $5.00 flat rate (3-5 business days)</li>
            <li>International: Calculated at checkout (7-14 business days)</li>
            <li>Express Shipping: $15.00 (1-2 business days)</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default ShippingPage;
