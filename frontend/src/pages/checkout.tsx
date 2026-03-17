import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ChevronRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

const CheckoutPage = () => {
  const { cart, cartCount, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 75 ? 0 : 5;
  const total = subtotal + shipping;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      clearCart();
    }, 2000);
  };

  if (success) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-[#C5A059] rounded-full flex items-center justify-center text-white mb-8"
          >
            <ShieldCheck className="w-10 h-10" />
          </motion.div>
          <h1 className="text-4xl font-serif text-[#1B3022] mb-4">Your Ritual Begins</h1>
          <p className="text-gray-500 max-w-sm mx-auto mb-10">
            Order #LMN-776 is being prepared with care. You will receive a confirmation email shortly.
          </p>
          <Link href="/shop" className="bg-[#1B3022] text-white px-10 py-4 text-xs font-bold tracking-widest uppercase hover:bg-[#2a4531] transition-colors rounded-full">
            Continue Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Main Checkout Form */}
          <div className="lg:w-2/3">
            <div className="flex items-center gap-4 mb-12 text-[10px] font-bold tracking-[0.2em] uppercase">
              <span className={step >= 1 ? "text-[#1B3022]" : "text-gray-300"}>Information</span>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className={step >= 2 ? "text-[#1B3022]" : "text-gray-300"}>Shipping</span>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className={step >= 3 ? "text-[#1B3022]" : "text-gray-300"}>Payment</span>
            </div>

            <form onSubmit={handlePayment} className="space-y-12">
              <section>
                <h2 className="text-2xl font-serif text-[#1B3022] mb-8">Contact Information</h2>
                <div className="space-y-6">
                  <input type="email" placeholder="Email Address" required className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-[#C5A059] transition-colors" />
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="marketing" className="accent-[#1B3022]" />
                    <label htmlFor="marketing" className="text-sm text-gray-500">Email me with news and offers</label>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-serif text-[#1B3022] mb-8">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="First Name" required className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-[#C5A059] transition-colors" />
                  <input type="text" placeholder="Last Name" required className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-[#C5A059] transition-colors" />
                  <input type="text" placeholder="Address" required className="w-full border-b border-gray-200 py-4 md:col-span-2 focus:outline-none focus:border-[#C5A059] transition-colors" />
                  <input type="text" placeholder="City" required className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-[#C5A059] transition-colors" />
                  <input type="text" placeholder="Postal Code" required className="w-full border-b border-gray-200 py-4 focus:outline-none focus:border-[#C5A059] transition-colors" />
                </div>
              </section>

              <button 
                type="submit"
                className="w-full md:w-auto bg-[#1B3022] text-white px-16 py-6 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#2a4531] transition-all rounded-full"
              >
                Complete Order
              </button>
            </form>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:w-1/3 bg-[#F9F9F9] p-8 rounded-3xl h-fit">
            <h3 className="text-xl font-serif text-[#1B3022] mb-8">Order Summary</h3>
            <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white flex-shrink-0">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-serif text-[#1B3022]">{item.name}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-serif text-[#1B3022]">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-gray-200 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-lg font-serif pt-4 border-t border-gray-200">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              Secure, Encrypted Transaction
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPage;
