import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Link from 'next/link';

const CartDrawer = () => {
  const { cart, removeFromCart, clearCart, isCartOpen, setIsCartOpen, addToCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-serif text-[#1B3022]">Your Bag</h2>
              <X 
                className="w-6 h-6 cursor-pointer text-[#1B3022] hover:text-[#C5A059] transition-colors" 
                onClick={() => setIsCartOpen(false)}
              />
            </div>

            <div className="flex-grow overflow-y-auto p-8 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-gray-300" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-serif text-xl mb-2">Your bag is empty</p>
                    <p className="text-gray-400 text-sm">Start exploring our botanical collections.</p>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-[#1B3022] text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#C5A059] transition-all"
                  >
                    Go Shop
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-6">
                    <div className="w-24 h-32 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-serif text-lg text-[#1B3022]">{item.name}</h3>
                          <Trash2 
                            className="w-4 h-4 text-gray-300 cursor-pointer hover:text-red-400 transition-colors" 
                            onClick={() => removeFromCart(item.id)}
                          />
                        </div>
                        <p className="text-xs text-[#C5A059] font-bold tracking-widest uppercase mb-4">{item.category}</p>
                        <div className="flex items-center gap-4">
                           <div className="flex items-center border border-gray-100 rounded-full px-3 py-1 gap-4">
                              <Minus className="w-3 h-3 cursor-pointer" onClick={() => removeFromCart(item.id)} />
                              <span className="text-sm font-medium">{item.quantity}</span>
                              <Plus className="w-3 h-3 cursor-pointer" onClick={() => addToCart(item)} />
                           </div>
                        </div>
                      </div>
                      <p className="text-[#1B3022] font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t border-gray-100 bg-gray-50/50 space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-gray-400 text-xs font-bold tracking-widest uppercase">Subtotal</span>
                  <span className="text-2xl font-serif text-[#1B3022]">${total.toFixed(2)}</span>
                </div>
                <Link 
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full bg-[#1B3022] text-white py-5 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#C5A059] transition-all shadow-xl flex items-center justify-center"
                >
                  Checkout Now
                </Link>
                <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest">
                  Shipping & taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
