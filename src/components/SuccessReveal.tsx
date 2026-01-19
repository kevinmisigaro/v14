'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SuccessRevealProps {
  isVisible: boolean;
  onButtonClick: () => void;
  showFinalMessage: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeUntilValentines(): TimeLeft {
  const now = new Date();
  const currentYear = now.getFullYear();
  let valentinesDay = new Date(currentYear, 1, 14); // February 14th

  // If Valentine's Day has passed this year, use next year
  if (now > valentinesDay) {
    valentinesDay = new Date(currentYear + 1, 1, 14);
  }

  const difference = valentinesDay.getTime() - now.getTime();

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function SuccessReveal({ isVisible, onButtonClick, showFinalMessage }: SuccessRevealProps) {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeUntilValentines());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeUntilValentines());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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
          <div className="relative z-10 text-center px-4 sm:px-6 md:px-8 w-full max-w-4xl mx-auto">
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
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif gradient-text mb-6 sm:mb-8 leading-tight"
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
                  className="flex justify-center gap-2 sm:gap-4 mb-6 sm:mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  {['#ff6b9d', '#ffd700', '#ff6b9d'].map((color, i) => (
                    <motion.svg
                      key={i}
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill={color}
                      className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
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
                  className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <motion.button
                    className="valentine-btn w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-lg sm:text-xl font-semibold rounded-full bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg"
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
                    className="valentine-btn w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-lg sm:text-xl font-semibold rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg"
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
                className="px-2"
              >
                <motion.div
                  className="mb-4 sm:mb-6"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="#ff1744"
                    className="mx-auto w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
                    style={{ filter: 'drop-shadow(0 0 20px rgba(255, 23, 68, 0.8))' }}
                  >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </motion.div>

                <motion.h1
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-white mb-4 sm:mb-6 leading-tight"
                  style={{
                    textShadow: '0 0 30px rgba(255, 107, 157, 0.8)',
                  }}
                >
                  You&apos;ve made me the happiest!
                </motion.h1>

                <motion.p
                  className="text-lg sm:text-xl md:text-2xl text-pink-200 mb-6 sm:mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  I love you, Karen
                </motion.p>

                {/* Animated hearts row */}
                <motion.div
                  className="flex justify-center gap-1 sm:gap-2 flex-wrap"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  {Array.from({ length: 7 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="text-xl sm:text-2xl md:text-3xl"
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

                {/* Countdown to Valentine's Day */}
                <motion.div
                  className="mt-8 sm:mt-10 md:mt-12 p-4 sm:p-6 bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/20 max-w-sm sm:max-w-md mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <h3 className="text-lg sm:text-xl text-pink-200 mb-4 pb-10">Countdown to Valentine&apos;s Day</h3>

                  <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-10">
                    {[
                      { value: timeLeft.days, label: 'Days' },
                      { value: timeLeft.hours, label: 'Hours' },
                      { value: timeLeft.minutes, label: 'Mins' },
                      { value: timeLeft.seconds, label: 'Secs' },
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        className="flex flex-col items-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.4 + index * 0.1 }}
                      >
                        <motion.div
                          className="bg-gradient-to-br from-pink-500/30 to-red-500/30 rounded-lg sm:rounded-xl p-2 sm:p-3 w-full border border-pink-400/30"
                          animate={{
                            boxShadow: [
                              '0 0 10px rgba(255, 107, 157, 0.3)',
                              '0 0 20px rgba(255, 107, 157, 0.5)',
                              '0 0 10px rgba(255, 107, 157, 0.3)',
                            ],
                          }}
                          transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                        >
                          <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                            {String(item.value).padStart(2, '0')}
                          </span>
                        </motion.div>
                        <span className="text-[10px] sm:text-xs text-pink-200/80 mt-1 sm:mt-2">{item.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    className="mt-4 text-2xl sm:text-3xl"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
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
