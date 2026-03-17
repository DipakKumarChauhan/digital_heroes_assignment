import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { id, name, description, price, images, category } = product;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F9F9F9] group mb-6">
        <Link href={`/product/${id}`}>
          <img 
            src={images[0]} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
        </Link>
        
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Quick Actions */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => addToCart(product)}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-[#1B3022] hover:bg-[#C5A059] hover:text-white transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </motion.button>
          <Link href={`/product/${id}`}>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-[#1B3022] hover:bg-[#C5A059] hover:text-white transition-colors"
            >
              <Eye className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <Link href={`/product/${id}`}>
            <h3 className="font-serif text-xl text-[#1B3022] hover:text-[#C5A059] transition-colors cursor-pointer">{name}</h3>
          </Link>
          <p className="font-serif text-[#1B3022]">${price.toFixed(2)}</p>
        </div>
        <p className="text-xs text-gray-500 uppercase tracking-widest">{category}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
