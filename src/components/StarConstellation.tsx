'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MessageStar {
  id: number;
  x: number;
  y: number;
  letter: string;
  order: number;
}

interface StarConstellationProps {
  onComplete: () => void;
  isComplete: boolean;
}

// Define stars that form "BE MY VALENTINE KAREN?" in a simpler, more visible pattern
// Using a single flowing constellation with key points
const generateMessageStars = (): MessageStar[] => {
  const stars: MessageStar[] = [];
  let order = 0;

  // Create a heart shape that subtly hints at the message
  // The stars will form a romantic constellation pattern
  // Simplified to make it achievable while still magical

  // Heart outline constellation - top left curve
  const heartPoints = [
    // Start at the bottom point of the heart
    { x: 50, y: 75 },
    // Left side going up
    { x: 35, y: 55 },
    { x: 25, y: 40 },
    { x: 22, y: 30 },
    { x: 28, y: 22 },
    { x: 38, y: 22 },
    // Top center dip
    { x: 50, y: 32 },
    // Right side
    { x: 62, y: 22 },
    { x: 72, y: 22 },
    { x: 78, y: 30 },
    { x: 75, y: 40 },
    { x: 65, y: 55 },
    // Back to bottom
    { x: 50, y: 75 },
    // Inner decorative stars
    { x: 42, y: 42 },
    { x: 50, y: 50 },
    { x: 58, y: 42 },
  ];

  heartPoints.forEach(p => {
    stars.push({
      id: order,
      x: p.x,
      y: p.y,
      letter: 'HEART',
      order: order++
    });
  });

  return stars;
};

export default function StarConstellation({ onComplete, isComplete }: StarConstellationProps) {
  const [messageStars] = useState<MessageStar[]>(generateMessageStars);
  const [clickedStars, setClickedStars] = useState<number[]>([]);
  const [isShaking, setIsShaking] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  const nextStarIndex = clickedStars.length;
  const totalStars = messageStars.length;

  useEffect(() => {
    if (clickedStars.length === totalStars && totalStars > 0) {
      setTimeout(() => {
        onComplete();
      }, 800);
    }
  }, [clickedStars.length, totalStars, onComplete]);

  useEffect(() => {
    if (clickedStars.length > 0) {
      setShowHint(false);
    }
  }, [clickedStars.length]);

  const handleStarClick = useCallback((star: MessageStar) => {
    if (isComplete) return;

    if (star.order === nextStarIndex) {
      setClickedStars(prev => [...prev, star.id]);
    } else {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        setClickedStars([]);
        setShowHint(true);
      }, 500);
    }
  }, [nextStarIndex, isComplete]);

  const getStarColor = (star: MessageStar) => {
    if (clickedStars.includes(star.id)) {
      return '#ffd700';
    }
    if (star.order === nextStarIndex && !isComplete) {
      return '#ffb6c1';
    }
    return '#ffffff';
  };

  const getStarSize = (star: MessageStar) => {
    if (clickedStars.includes(star.id)) {
      return 16;
    }
    if (star.order === nextStarIndex && !isComplete) {
      return 14;
    }
    return 10;
  };

  const progress = Math.round((clickedStars.length / totalStars) * 100);

  return (
    <div className={`relative w-full h-full ${isShaking ? 'shake' : ''}`}>
      {/* Progress indicator */}
      {!isComplete && clickedStars.length > 0 && (
        <motion.div
          className="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-40"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-full px-3 sm:px-4 py-1.5 sm:py-2 border border-white/20">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-24 sm:w-32 h-1.5 sm:h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full"
                  style={{ background: 'linear-gradient(to right, #ff6b9d, #ffd700)' }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="text-white/70 text-xs sm:text-sm font-medium">{clickedStars.length}/{totalStars}</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* SVG for stars and connections */}
      <svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 20 }}
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b9d" />
            <stop offset="50%" stopColor="#ffd700" />
            <stop offset="100%" stopColor="#ff6b9d" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="strongGlow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {clickedStars.map((starId, index) => {
          if (index === 0) return null;
          const currentStar = messageStars.find(s => s.id === starId);
          const prevStar = messageStars.find(s => s.id === clickedStars[index - 1]);
          if (!currentStar || !prevStar) return null;

          return (
            <motion.line
              key={`line-${index}`}
              x1={`${prevStar.x}%`}
              y1={`${prevStar.y}%`}
              x2={`${currentStar.x}%`}
              y2={`${currentStar.y}%`}
              stroke="url(#lineGradient)"
              strokeWidth="3"
              filter="url(#strongGlow)"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          );
        })}

        {/* Stars */}
        {messageStars.map((star) => {
          const isClicked = clickedStars.includes(star.id);
          const isNext = star.order === nextStarIndex && !isComplete;

          return (
            <motion.g
              key={star.id}
              style={{ cursor: isComplete ? 'default' : 'pointer' }}
              onClick={() => handleStarClick(star)}
            >
              {/* Outer glow ring for clicked stars */}
              {isClicked && (
                <motion.circle
                  cx={`${star.x}%`}
                  cy={`${star.y}%`}
                  r={25}
                  fill="none"
                  stroke="#ffd700"
                  strokeWidth="1"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0.4, 0.1, 0.4],
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}

              {/* Pulsing beacon for next star */}
              {isNext && (
                <>
                  <motion.circle
                    cx={`${star.x}%`}
                    cy={`${star.y}%`}
                    r={30}
                    fill="none"
                    stroke="#ff6b9d"
                    strokeWidth="2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0.6, 0, 0.6],
                      scale: [0.6, 1.5, 0.6],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.circle
                    cx={`${star.x}%`}
                    cy={`${star.y}%`}
                    r={20}
                    fill="none"
                    stroke="#ffb6c1"
                    strokeWidth="1"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: [0.8, 0, 0.8],
                      scale: [0.8, 1.3, 0.8],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: 0.2,
                    }}
                  />
                </>
              )}

              {/* Main star with sparkle effect */}
              <motion.circle
                cx={`${star.x}%`}
                cy={`${star.y}%`}
                r={getStarSize(star)}
                fill={getStarColor(star)}
                filter={isClicked || isNext ? 'url(#strongGlow)' : 'url(#glow)'}
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: 1,
                  opacity: isClicked ? 1 : isNext ? 1 : 0.7,
                }}
                transition={{
                  scale: { delay: star.order * 0.05, duration: 0.5, type: 'spring' },
                  opacity: { duration: 0.3 },
                }}
                whileHover={!isComplete ? { scale: 1.4 } : {}}
              />

              {/* Sparkle rays for clicked stars */}
              {isClicked && (
                <motion.g>
                  {[0, 45, 90, 135].map((angle) => (
                    <motion.line
                      key={angle}
                      x1={`${star.x}%`}
                      y1={`${star.y}%`}
                      x2={`${star.x}%`}
                      y2={`${star.y - 2}%`}
                      stroke="#ffd700"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{
                        transformOrigin: `${star.x}% ${star.y}%`,
                        transform: `rotate(${angle}deg)`,
                      }}
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{
                        opacity: [0.8, 0.3, 0.8],
                        scaleY: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: angle * 0.02,
                      }}
                    />
                  ))}
                </motion.g>
              )}
            </motion.g>
          );
        })}
      </svg>

      {/* Hint text */}
      <AnimatePresence>
        {showHint && !isComplete && clickedStars.length === 0 && (
          <motion.div
            className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-30 w-full max-w-xs sm:max-w-sm px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl px-4 sm:px-6 py-2 sm:py-3 border border-white/20">
              <p className="text-pink-200/90 text-xs sm:text-sm md:text-base text-center">
                Click the glowing star to start drawing
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion celebration effect */}
      {clickedStars.length === totalStars && totalStars > 0 && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(255, 107, 157, 0.2) 0%, transparent 60%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
