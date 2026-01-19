'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Heart {
  id: number;
  x: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
  rotation: number;
}

interface HeartConfettiProps {
  isActive: boolean;
}

export default function HeartConfetti({ isActive }: HeartConfettiProps) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const colors = [
      '#ff6b9d', // pink
      '#ff1744', // red
      '#ffffff', // white
      '#ffb6c1', // light pink
      '#ff69b4', // hot pink
      '#ffd700', // gold
    ];

    const createHearts = () => {
      const newHearts: Heart[] = [];
      for (let i = 0; i < 50; i++) {
        newHearts.push({
          id: i,
          x: Math.random() * 100,
          size: Math.random() * 20 + 15,
          color: colors[Math.floor(Math.random() * colors.length)],
          delay: Math.random() * 2,
          duration: Math.random() * 3 + 4,
          rotation: Math.random() * 360,
        });
      }
      setHearts(newHearts);
    };

    createHearts();

    const interval = setInterval(createHearts, 5000);
    return () => clearInterval(interval);
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={`${heart.id}-${Date.now()}`}
            className="absolute"
            style={{
              left: `${heart.x}%`,
              top: '-50px',
            }}
            initial={{ y: -50, rotate: 0, opacity: 1 }}
            animate={{
              y: window.innerHeight + 100,
              rotate: heart.rotation + 360,
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              ease: 'easeIn',
            }}
          >
            <svg
              width={heart.size}
              height={heart.size}
              viewBox="0 0 24 24"
              fill={heart.color}
              style={{
                filter: `drop-shadow(0 0 6px ${heart.color})`,
              }}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
