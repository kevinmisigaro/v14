'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShootingStarData {
  id: number;
  startX: number;
  startY: number;
}

export default function ShootingStar() {
  const [shootingStars, setShootingStars] = useState<ShootingStarData[]>([]);

  useEffect(() => {
    const createShootingStar = () => {
      const id = Date.now();
      const startX = Math.random() * 60 + 10;
      const startY = Math.random() * 30;

      setShootingStars(prev => [...prev, { id, startX, startY }]);

      setTimeout(() => {
        setShootingStars(prev => prev.filter(s => s.id !== id));
      }, 1500);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        createShootingStar();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {shootingStars.map((star) => (
        <motion.div
          key={star.id}
          className="fixed pointer-events-none z-10"
          style={{
            left: `${star.startX}%`,
            top: `${star.startY}%`,
          }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, 300, 500],
            y: [0, 200, 400],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 1.5,
            ease: 'easeOut',
          }}
        >
          <div
            className="relative"
            style={{
              width: '100px',
              height: '2px',
              background: 'linear-gradient(to right, transparent, white, rgba(255, 215, 0, 0.8))',
              transform: 'rotate(45deg)',
              transformOrigin: 'left center',
              boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.5)',
            }}
          />
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
