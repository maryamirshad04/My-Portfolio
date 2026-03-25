"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ onClose, children }) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="relative bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-gray-400 z-10 text-2xl"
          >
            ✕
          </button>

          <div className="p-2">
            {children}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}