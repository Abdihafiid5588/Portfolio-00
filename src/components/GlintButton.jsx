import React from 'react';
import { motion } from 'framer-motion';

export default function GlintButton({ children, className = '', ...props }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`glint-btn inline-flex items-center justify-center rounded-md border border-white/10 bg-white/10 px-5 py-3 text-cyan-200 hover:bg-white/15 ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
