'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SuccessRevealProps {
  isVisible: boolean;
  onButtonClick: () => void;
  showFinalMessage: boolean;
}

export default function SuccessReveal({ isVisible, onButtonClick, showFinalMessage }: SuccessRevealProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Overlay with romantic gradient */}
          <motion.div
            className="absolute inset-0 success-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: showFinalMessage ? 1 : 0.7 }}
            transition={{ duration: 1.5 }}
          />

          {/* Content */}
          <div className="relative z-10 text-center px-4">
            {!showFinalMessage ? (
              <>
                {/* Main Message */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    ease: [0.175, 0.885, 0.32, 1.275],
                  }}
                >
                  <motion.h1
                    className="text-4xl md:text-6xl lg:text-7xl font-serif gradient-text mb-8"
                    animate={{
                      textShadow: [
                        '0 0 20px rgba(255, 107, 157, 0.5)',
                        '0 0 40px rgba(255, 215, 0, 0.5)',
                        '0 0 20px rgba(255, 107, 157, 0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Be My Valentine Karen?
                  </motion.h1>
                </motion.div>

                {/* Decorative hearts */}
                <motion.div
                  className="flex justify-center gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {['#ff6b9d', '#ffd700', '#ff6b9d'].map((color, i) => (
                    <motion.svg
                      key={i}
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill={color}
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, i === 1 ? 0 : i === 0 ? -10 : 10, 0],
                      }}
                      transition={{
                        duration: 1,
                        delay: i * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ filter: `drop-shadow(0 0 10px ${color})` }}
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </motion.svg>
                  ))}
                </motion.div>

                {/* Buttons */}
                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <motion.button
                    className="valentine-btn px-8 py-4 text-xl font-semibold rounded-full bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg"
                    onClick={onButtonClick}
                    onMouseEnter={() => setHoveredButton('yes')}
                    onMouseLeave={() => setHoveredButton(null)}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 107, 157, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                    animate={
                      hoveredButton === 'yes'
                        ? { y: [0, -5, 0] }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                  >
                    Yes!
                  </motion.button>

                  <motion.button
                    className="valentine-btn px-8 py-4 text-xl font-semibold rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg"
                    onClick={onButtonClick}
                    onMouseEnter={() => setHoveredButton('ofcourse')}
                    onMouseLeave={() => setHoveredButton(null)}
                    whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 0, 100, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                    animate={
                      hoveredButton === 'ofcourse'
                        ? { y: [0, -5, 0] }
                        : {}
                    }
                    transition={{ duration: 0.3 }}
                  >
                    Of Course!
                  </motion.button>
                </motion.div>
              </>
            ) : (
              /* Final Success Message */
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  duration: 0.8,
                  ease: [0.175, 0.885, 0.32, 1.275],
                }}
              >
                <motion.div
                  className="mb-6"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg
                    width="100"
                    height="100"
                    viewBox="0 0 24 24"
                    fill="#ff1744"
                    className="mx-auto"
                    style={{ filter: 'drop-shadow(0 0 20px rgba(255, 23, 68, 0.8))' }}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </motion.div>

                <motion.h1
                  className="text-3xl md:text-5xl lg:text-6xl font-serif text-white mb-6"
                  style={{
                    textShadow: '0 0 30px rgba(255, 107, 157, 0.8)',
                  }}
                >
                  You&apos;ve made me the happiest!
                </motion.h1>

                <motion.p
                  className="text-xl md:text-2xl text-pink-200 mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  I love you, Karen
                </motion.p>

                {/* Animated hearts row */}
                <motion.div
                  className="flex justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {Array.from({ length: 7 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="text-2xl md:text-3xl"
                      animate={{
                        y: [0, -10, 0],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 1,
                        delay: i * 0.1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      {i % 2 === 0 ? '❤️' : '💕'}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Date proposal section */}
                <motion.div
                  className="mt-12 p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <h3 className="text-xl text-pink-200 mb-3">Our Valentine&apos;s Date</h3>
                  <p className="text-white/80">
                    Let&apos;s make it special together. Whatever you want to do, wherever you want to go - I just want to be with you.
                  </p>
                  <motion.div
                    className="mt-4 text-3xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    💝
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
