import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AnnouncementBar = () => {
  const announcements = [
    "Complimentary shipping on orders over $75",
    "Join our community for 15% off your first ritual",
    "Carbon-neutral delivery on all botanical collections"
  ];

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#1B3022] text-white py-2 overflow-hidden relative h-10 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="text-[10px] font-bold tracking-[0.2em] uppercase text-center absolute"
        >
          {announcements[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default AnnouncementBar;
