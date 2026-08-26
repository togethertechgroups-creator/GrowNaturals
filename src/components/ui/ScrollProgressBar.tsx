'use client';

import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #1B4332 0%, #2D6A4F 30%, #C86D51 65%, #D48B38 100%)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 1000,
        pointerEvents: 'none',
        boxShadow: '0 0 10px rgba(200, 109, 81, 0.5)',
      }}
    />
  );
}
