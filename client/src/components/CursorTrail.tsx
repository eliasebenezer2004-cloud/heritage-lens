import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * CursorTrail - Subtle cursor following particles
 * 3-4 gold particles that trail the cursor and fade quickly
 * Only renders on desktop (non-touch devices)
 */

interface Particle {
  id: number;
  x: number;
  y: number;
  scale: number;
  opacity: number;
}

const PARTICLE_COUNT = 4;
const TRAIL_DELAY = [0, 0.05, 0.1, 0.15];

export function CursorTrail() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.matchMedia('(min-width: 768px)').matches && !('ontouchstart' in window));
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      setParticles(prev => {
        const newParticles = [...prev];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          newParticles[i] = {
            id: Date.now() + i,
            x: e.clientX,
            y: e.clientY,
            scale: 1 - i * 0.2,
            opacity: 0.6 - i * 0.15,
          };
        }
        return newParticles.slice(-PARTICLE_COUNT);
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isDesktop, cursorX, cursorY]);

  if (!isDesktop) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999]">
      {/* Main cursor dot */}
      <motion.div
        className="fixed w-2 h-2 bg-accent rounded-full -translate-x-1 -translate-y-1"
        style={{ x: smoothX, y: smoothY }}
      />

      {/* Trail particles */}
      {particles.map((particle, idx) => (
        <motion.div
          key={particle.id}
          className="fixed w-1.5 h-1.5 bg-accent/60 rounded-full -translate-x-1 -translate-y-1"
          initial={{ x: particle.x, y: particle.y, scale: particle.scale, opacity: particle.opacity }}
          animate={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.6, delay: TRAIL_DELAY[idx], ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}
