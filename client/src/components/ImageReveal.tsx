import { motion, useInView } from 'framer-motion';
import React from 'react';

/**
 * ImageReveal - Clip-path curtain reveal animation for images
 * Reveals image from center outward on scroll
 */

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'horizontal' | 'vertical' | 'center';
  delay?: number;
}

export function ImageReveal({
  children,
  className = '',
  direction = 'center',
  delay = 0,
}: ImageRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const getClipPath = (progress: number) => {
    const inset = (1 - progress) * 50;
    switch (direction) {
      case 'horizontal':
        return `inset(0 ${inset}% 0 ${inset}%)`;
      case 'vertical':
        return `inset(${inset}% 0 ${inset}% 0)`;
      case 'center':
      default:
        return `inset(${inset}% ${inset}%)`;
    }
  };

  return (
    <motion.div
      ref={ref}
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: getClipPath(0) }}
      animate={isInView ? { clipPath: getClipPath(1) } : {}}
      transition={{ duration: 0.8, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}
