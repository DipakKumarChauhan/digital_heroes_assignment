import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { AnimatePresence } from 'framer-motion';
import { CartProvider } from '../context/CartContext';

export default function App({ Component, pageProps, router }: AppProps) {
  return (
    <CartProvider>
      <AnimatePresence mode="wait">
        <Component {...pageProps} key={router.route} />
      </AnimatePresence>
    </CartProvider>
  );
}
