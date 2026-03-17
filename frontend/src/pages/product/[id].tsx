import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';
import TrustSignals from '../../components/TrustSignals';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Link from 'next/link';

const ProductDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8000/api/v1/products/${id}`)
        .then(res => res.json())
        .then(data => {
          setProduct(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Layout><div className="min-h-screen flex items-center justify-center font-serif">Deeply hydrating...</div></Layout>;
  if (!product) return <Layout><div className="min-h-screen flex items-center justify-center font-serif">Product disappeared into the woods.</div></Layout>;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Link href="/shop" className="inline-flex items-center text-xs font-bold tracking-widest uppercase text-[#1B3022] hover:text-[#C5A059] transition-colors mb-12">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-3xl overflow-hidden aspect-square bg-[#F9F9F9]"
          >
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs mb-4 block font-bold">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif text-[#1B3022] mb-6">{product.name}</h1>
            <p className="text-2xl font-serif text-[#1B3022] mb-8">${product.price.toFixed(2)}</p>
            
            <div className="prose prose-stone text-gray-600 leading-relaxed mb-10">
              <p>{product.description}</p>
            </div>

            {product.variants && (
              <div className="mb-10">
                <p className="text-[10px] font-bold tracking-widest uppercase text-[#1B3022] mb-4">Size</p>
                <div className="flex gap-4">
                  {product.variants.map((v: string) => (
                    <button key={v} className="px-6 py-2 border border-gray-100 rounded-full text-sm hover:border-[#C5A059] hover:text-[#C5A059] transition-all">
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={() => addToCart(product)}
              className="w-full bg-[#1B3022] text-white py-5 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center hover:bg-[#2a4531] transition-all group"
            >
              <ShoppingBag className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" />
              Add to Bag
            </button>

            <div className="mt-12 space-y-4 pt-12 border-t border-gray-100 text-[10px] font-bold tracking-widest uppercase text-gray-400">
              <p>SKU: {product.sku || 'N/A'}</p>
              <p>Free standard shipping on all orders</p>
            </div>
          </motion.div>
        </div>

        <TrustSignals />
      </div>
    </Layout>
  );
};

export default ProductDetails;
