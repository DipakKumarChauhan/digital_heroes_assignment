import React from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { motion } from 'framer-motion';

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Midnight Recovery Serum",
    category: "Serums",
    description: "An intensive botanical treatment that restores radiance while you sleep.",
    price: 45.0,
    images: ["https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800"]
  },
  {
    id: "2",
    name: "Pearl Radiance Moisturizer",
    category: "Moisturizers",
    description: "Ultra-lightweight hydration infused with crushed pearl minerals.",
    price: 38.0,
    images: ["https://images.unsplash.com/photo-1615900119312-2acd3a71f3aa?auto=format&fit=crop&q=80&w=800"]
  },
  {
    id: "3",
    name: "Essence of Immortality",
    category: "Treatments",
    description: "A potent anti-aging elixir featuring rare botanical stem cells.",
    price: 95.0,
    images: ["https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8"]
  },
  {
    id: "4",
    name: "Mineral Clay Mask",
    category: "Cleansers",
    description: "Deep-cleansing clay that draws out impurities without stripping moisture.",
    price: 32.0,
    images: ["https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&q=80&w=800"]
  }
];

const Shop = () => {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-20">
        <header className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C5A059] uppercase tracking-[0.3em] text-sm mb-4 block font-bold"
          >
            The Full Catalog
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif text-[#1B3022]">Our Formulations</h1>
        </header>

        {/* Filters Placeholder */}
        <div className="flex flex-wrap gap-8 mb-16 border-b border-gray-100 pb-8 text-sm font-bold tracking-widest uppercase text-gray-400">
           <span className="text-[#1B3022] border-b-2 border-[#C5A059] pb-2 cursor-pointer transition-all">All Products</span>
           <span className="hover:text-[#1B3022] cursor-pointer transition-all">Serums</span>
           <span className="hover:text-[#1B3022] cursor-pointer transition-all">Moisturizers</span>
           <span className="hover:text-[#1B3022] cursor-pointer transition-all">Cleansers</span>
           <span className="hover:text-[#1B3022] cursor-pointer transition-all">Treatments</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Shop;
