'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MusicToggle() {
  const [showPlayer, setShowPlayer] = useState(true);
  const [isMinimized, setIsMinimized] = useState(true);

  return (
    <>
      {/* Music toggle button - only show when player is hidden */}
      {!showPlayer && (
        <motion.button
          onClick={() => setShowPlayer(true)}
          className="fixed top-4 right-4 z-50 p-2 sm:p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          title="Show Music Player"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-pink-300 w-5 h-5 sm:w-6 sm:h-6"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </motion.button>
      )}

      {/* Spotify player - fixed position, non-blocking */}
      <AnimatePresence>
        {showPlayer && (
          <motion.div
            className={`fixed z-50 ${
              isMinimized
                ? 'bottom-4 right-4 w-auto'
                : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100%-2rem)] sm:w-[320px] md:w-[380px]'
            }`}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {isMinimized ? (
              /* Minimized state - small pill */
              <motion.div
                className="flex items-center gap-2 bg-black/80 backdrop-blur-md rounded-full px-3 py-2 border border-white/20 shadow-xl cursor-pointer"
                onClick={() => setIsMinimized(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                layoutId="player-container"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-white/80 text-xs sm:text-sm">Au Revoir - OneRepublic</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/60"
                >
                  <polyline points="18 15 12 9 6 15" />
                </svg>
              </motion.div>
            ) : (
              /* Expanded state - full player */
              <motion.div
                className="bg-black/90 backdrop-blur-md rounded-xl border border-white/20 shadow-2xl overflow-hidden"
                layoutId="player-container"
              >
                {/* Header with controls */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-white/10">
                  <span className="text-white/60 text-xs">Now Playing</span>
                  <div className="flex items-center gap-1">
                    {/* Minimize button */}
                    <button
                      onClick={() => setIsMinimized(true)}
                      className="p-1.5 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
                      title="Minimize"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </button>
                    {/* Close button */}
                    <button
                      onClick={() => {
                        setShowPlayer(false);
                        setIsMinimized(false);
                      }}
                      className="p-1.5 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
                      title="Close"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Spotify embed */}
                <iframe
                  src="https://open.spotify.com/embed/track/7o2358n8gXUn6wAI6WgJwz?utm_source=generator&theme=0&autoplay=1"
                  width="100%"
                  height="152"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="border-0"
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
