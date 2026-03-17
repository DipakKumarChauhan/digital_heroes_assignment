import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { motion } from 'framer-motion';
import Link from 'next/link';
import TrustSignals from '../components/TrustSignals';
import { useCart } from '../context/CartContext';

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

export default function Home() {
  // Assuming 'products' would be fetched or derived, for now, using MOCK_PRODUCTS to avoid an error.
  // The instruction snippet implies 'products' is available, but doesn't define it.
  // To make the code syntactically correct and runnable, I'll use MOCK_PRODUCTS for 'products'.
  // If 'products' is meant to come from a different source (e.g., useCart), that part of the context is missing.
  const products = MOCK_PRODUCTS; 

  return (
    <Layout>
      <div className="overflow-x-hidden -mt-20"> {/* Offset the layout padding for the hero */}
        <Hero />

        {/* Featured Collection */}
        <section className="max-w-7xl mx-auto py-24 px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-[#C5A059] uppercase tracking-[0.2em] text-xs mb-4 block font-bold"
              >
                Curated Selection
              </motion.span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022]">The Essential Collection</h2>
            </div>
            <a href="/shop" className="text-sm font-bold tracking-widest uppercase border-b-2 border-[#C5A059] pb-1 hover:text-[#C5A059] transition-colors">
              View All Products
            </a>
          </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
        </section>

        {/* Best Sellers */}
        <section className="bg-gray-50 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[#C5A059] uppercase tracking-[0.2em] text-xs mb-4 block font-bold">Most Loved</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022]">Best Sellers</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {products.slice(0, 3).map((product) => (
                 <ProductCard key={`best-${product.id}`} product={product} />
               ))}
            </div>
          </div>
        </section>

        <TrustSignals />

        {/* Testimonials */}
        <section className="py-24 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div className="relative">
                   <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                      <img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800" alt="Skin Results" className="w-full h-full object-cover" />
                   </div>
                   <div className="absolute -bottom-10 -right-10 bg-[#C5A059] p-10 rounded-2xl text-white hidden md:block">
                      <p className="text-4xl font-serif mb-2">98%</p>
                      <p className="text-xs uppercase tracking-widest font-bold">Reported Brighter Skin</p>
                   </div>
                </div>
                <div className="space-y-12">
                   <span className="text-[#C5A059] uppercase tracking-[0.2em] text-xs block font-bold">Real Results</span>
                   <h2 className="text-4xl md:text-6xl font-serif text-[#1B3022] leading-tight italic">
                      "My skin has never felt so alive. The Luminescence ritual is now my daily non-negotiable."
                   </h2>
                   <div>
                      <p className="text-[#1B3022] font-bold text-lg">Elena Vance</p>
                      <p className="text-gray-400 text-sm uppercase tracking-widest">Verified Customer</p>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Brand Philosophy */}
        <section className="bg-[#1B3022] py-32 text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <div className="mb-12 inline-block">
               <div className="w-16 h-16 border border-[#C5A059] rounded-full flex items-center justify-center p-4">
                  <div className="w-full h-full bg-white rounded-full" />
               </div>
            </div>
            <h2 className="text-3xl md:text-6xl font-serif mb-12 leading-snug">
              "We believe that beauty is a reflection <br className="hidden md:block" /> of deep-rooted wellness and intentional care."
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed text-lg">
              Our formulations combine ancient botanical wisdom with modern biotechnological advancements to deliver results that you can see and feel.
            </p>
            <Link href="/rituals" className="inline-block mt-16 text-[#C5A059] border-b border-[#C5A059] pb-1 text-sm font-bold tracking-widest uppercase hover:text-white hover:border-white transition-all">
              Discover Our Rituals
            </Link>
          </div>
        </section>

        {/* Instagram Grid (Mockup) */}
        <section className="py-24 px-6">
           <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[#C5A059] uppercase tracking-[0.2em] text-xs mb-4 block font-bold">@LUMINA_SKINCARE</span>
                <h2 className="text-3xl font-serif text-[#1B3022]">Shared Luminosity</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {[
                   "https://images.unsplash.com/photo-1556228578-0d85b1a4d571",
                   "https://images.unsplash.com/photo-1570197711456-6186a9fd362c",
                   "https://images.unsplash.com/photo-1594411475713-39f1143ab7be",
                   "https://images.unsplash.com/photo-1620916566398-39f1143ab7be"
                 ].map((src, i) => (
                   <div key={i} className="aspect-square rounded-xl overflow-hidden group relative">
                      <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-[#1B3022]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                   </div>
                 ))}
              </div>
           </div>
        </section>
      </div>
    </Layout>
  );
}
