'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

const GBVAwarenessButton = () => {
  const router = useRouter();
  const [showAnimation, setShowAnimation] = useState(false);

  const handleClick = () => {
    setShowAnimation(true);
    
    // Navigate after animation completes (matches progress bar duration)
    setTimeout(() => {
      router.push('/get-help');
    }, 3000);
  };

  return (
    <div className="relative inline-block">
      {/* Main Button - Matches original sizing and outline style */}
      <motion.button
        onClick={handleClick}
        disabled={showAnimation}
        className="relative border-2 border-white text-primary hover:bg-red-600 hover:text-white text-lg px-8 py-6 h-auto rounded-md font-semibold transition-colors duration-300 shadow-lg bg-transparent disabled:cursor-not-allowed overflow-hidden"
        whileHover={{ scale: showAnimation ? 1 : 1.05 }}
        whileTap={{ scale: showAnimation ? 1 : 0.95 }}
      >
        {/* Heartbeat pulse effect */}
        {showAnimation && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-red-500 to-primary rounded-md"
            animate={{
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 1,
              repeat: 3,
              ease: "easeInOut",
            }}
          />
        )}
        
        <span className="relative z-10 flex items-center gap-3">
          Get Help Now
          <motion.span
            animate={showAnimation ? {
              scale: [1, 1.2, 1],
            } : {}}
            transition={{
              duration: 1,
              repeat: showAnimation ? 3 : 0,
              ease: "easeInOut",
              delay: 0.5,
            }}
          >
          </motion.span>
        </span>
      </motion.button>

      {/* Ripple waves expanding from button */}
      <AnimatePresence>
        {showAnimation && (
          <>
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="absolute inset-0 rounded-md border-4 border-primary/50 -top-2 -left-2 -right-2 -bottom-2"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{
                  scale: [1, 3, 5],
                  opacity: [0.8, 0.4, 0],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.4,
                  ease: "easeOut",
                }}
              />
            ))}
            
            {/* Second set of ripples in red */}
            {[0, 1, 2].map((index) => (
              <motion.div
                key={`red-${index}`}
                className="absolute inset-0 rounded-md border-4 border-destructive/50 -top-2 -left-2 -right-2 -bottom-2"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{
                  scale: [1, 3.5, 6],
                  opacity: [0.8, 0.4, 0],
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.4 + 0.2,
                  ease: "easeOut",
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Full-screen overlay with empowering message */}
      <AnimatePresence>
        {showAnimation && (
          <motion.div
            className="fixed inset-0 bg-primary bg-opacity-95 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="text-center px-8 max-w-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              {/* Protective shield icon */}
              <motion.div
                className="mb-6 flex justify-center"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="relative w-24 h-24">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <motion.path
                      d="M50 5 L90 25 L90 50 Q90 80 50 95 Q10 80 10 50 L10 25 Z"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                    <motion.path
                      d="M35 50 L45 60 L65 40"
                      fill="none"
                      stroke="white"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 1, ease: "easeInOut" }}
                    />
                  </svg>
                </div>
              </motion.div>

              {/* Main message */}
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-white mb-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
              >
                You're Not Alone
              </motion.h2>
              
              <motion.p
                className="text-xl md:text-2xl text-primary-100 mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                Your voice matters. Your safety matters.
              </motion.p>

              <motion.div
                className="flex items-center justify-center gap-4 text-white text-lg"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <span className="font-semibold">Speak Up</span>
                <span className="text-3xl">•</span>
                <span className="font-semibold">Seek Help</span>
                <span className="text-3xl">•</span>
                <span className="font-semibold">End GBV</span>
              </motion.div>

              {/* Empowerment hands */}
              <motion.div
                className="mt-8 text-6xl"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.3, duration: 0.5, type: "spring" }}
              >
                🤝
              </motion.div>

              {/* Progress indicator */}
              <motion.div
                className="mt-8 w-64 h-1 bg-primary-700 rounded-full mx-auto overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GBVAwarenessButton;