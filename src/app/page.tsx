'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from '@/components/StarField';
import StarConstellation from '@/components/StarConstellation';
import ShootingStar from '@/components/ShootingStar';
import HeartConfetti from '@/components/HeartConfetti';
import MusicToggle from '@/components/MusicToggle';
import CursorGlow from '@/components/CursorGlow';
import SuccessReveal from '@/components/SuccessReveal';

export default function Home() {
  const [isConstellationComplete, setIsConstellationComplete] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleConstellationComplete = useCallback(() => {
    setIsConstellationComplete(true);
  }, []);

  const handleButtonClick = useCallback(() => {
    setShowConfetti(true);
    setShowFinalMessage(true);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      {/* Background star field */}
      <StarField />

      {/* Shooting stars effect */}
      <ShootingStar />

      {/* Cursor glow effect */}
      <CursorGlow />

      {/* Music toggle */}
      <MusicToggle />

      {/* Title */}
      <AnimatePresence>
        {!isConstellationComplete && (
          <motion.div
            className="fixed top-4 sm:top-6 left-0 right-0 z-30 text-center px-4 safe-area-inset-top"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <motion.h1
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif text-white/90"
              style={{
                textShadow: '0 0 20px rgba(255, 182, 193, 0.5)',
                fontStyle: 'italic',
              }}
              animate={{
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              Connect the stars...
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Star constellation game */}
      <StarConstellation
        onComplete={handleConstellationComplete}
        isComplete={isConstellationComplete}
      />

      {/* Success reveal with message and buttons */}
      <SuccessReveal
        isVisible={isConstellationComplete}
        onButtonClick={handleButtonClick}
        showFinalMessage={showFinalMessage}
      />

      {/* Heart confetti */}
      <HeartConfetti isActive={showConfetti} />

      {/* Footer credit */}
      <motion.div
        className="fixed bottom-3 sm:bottom-4 left-0 right-0 text-center z-10 px-4 safe-area-inset-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2 }}
      >
        <p className="text-white/30 text-[10px] sm:text-xs">
          Made with love for Karen
        </p>
      </motion.div>
    </main>
  );
}
