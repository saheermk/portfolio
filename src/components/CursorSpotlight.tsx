'use client';
import { useEffect } from 'react';
import { motion, useSpring, useMotionTemplate } from 'framer-motion';

export const CursorSpotlight = () => {
  const springX = useSpring(-600, { stiffness: 180, damping: 32, mass: 0.5 });
  const springY = useSpring(-600, { stiffness: 180, damping: 32, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  const background = useMotionTemplate`radial-gradient(600px circle at ${springX}px ${springY}px, rgba(235,89,57,0.15), transparent 80%)`;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-50 mix-blend-screen"
      style={{ background }}
    />
  );
};
