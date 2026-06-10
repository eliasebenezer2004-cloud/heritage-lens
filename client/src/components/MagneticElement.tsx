import { motion, useMotionValue, useSpring } from 'framer-motion';
import React from 'react';

/**
 * MagneticElement - Wrapper that applies magnetic pull toward cursor
 * Spring-physics based for organic feel
 * Proximity threshold determines when the effect activates
 */

interface MagneticElementProps {
  children: React.ReactNode;
  strength?: number;
  proximity?: number;
  className?: string;
}

export function MagneticElement({
  children,
  strength = 0.3,
  proximity = 100,
  className = '',
}: MagneticElementProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < proximity) {
      const pull = 1 - distance / proximity;
      x.set(distX * strength * pull);
      y.set(distY * strength * pull);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
