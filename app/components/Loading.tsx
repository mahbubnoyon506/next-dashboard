"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-40">
      <motion.div
        className="w-4 h-4 bg-blue-500 rounded-full mx-1"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="w-4 h-4 bg-blue-500 rounded-full mx-1"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: 0.2,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="w-4 h-4 bg-blue-500 rounded-full mx-1"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: 0.4,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
