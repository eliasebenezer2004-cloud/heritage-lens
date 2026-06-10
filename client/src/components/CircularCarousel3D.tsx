import { motion, useAnimationControls } from 'framer-motion';
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * CircularCarousel3D - True 3D ring carousel
 * Images arranged in a circle, rotating on Y-axis
 * CSS preserve-3d + perspective for real depth
 */

interface CarouselItem {
  id: string;
  image: string;
  title: string;
  description?: string;
}

interface CircularCarousel3DProps {
  items: CarouselItem[];
  autoplay?: boolean;
  autoplayInterval?: number;
}

export function CircularCarousel3D({
  items,
  autoplay = true,
  autoplayInterval = 5000,
}: CircularCarousel3DProps) {
  const [current, setCurrent] = useState(0);
  const controls = useAnimationControls();
  const itemCount = items.length;
  const angleStep = 360 / itemCount;
  const radius = 320;

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    controls.start({
      rotateY: -index * angleStep,
      transition: { type: 'spring', stiffness: 80, damping: 20 },
    });
  }, [angleStep, controls]);

  const handleNext = () => goTo((current + 1) % itemCount);
  const handlePrev = () => goTo((current - 1 + itemCount) % itemCount);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, autoplayInterval);
    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, handleNext]);

  return (
    <div className="relative w-full py-20 overflow-hidden bg-background">
      {/* Title */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display text-5xl text-primary mb-4">Our Portfolio</h2>
        <p className="font-serif text-xl text-foreground/70 max-w-2xl mx-auto">
          A curated collection of moments that define love, tradition, and joy
        </p>
      </motion.div>

      {/* 3D Carousel Container */}
      <div className="relative h-[480px] flex items-center justify-center" style={{ perspective: 1200 }}>
        <motion.div
          className="relative w-[280px] h-[400px]"
          style={{ transformStyle: 'preserve-3d' }}
          animate={controls}
          initial={{ rotateY: 0 }}
        >
          {items.map((item, idx) => {
            const angle = idx * angleStep;
            const isActive = idx === current;
            return (
              <motion.div
                key={item.id}
                className="absolute top-0 left-0 w-full h-full"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div
                  className={`relative w-full h-full overflow-hidden transition-all duration-500 ${
                    isActive
                      ? 'shadow-2xl shadow-primary/30'
                      : 'shadow-lg opacity-60 scale-90'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />

                  {/* Content overlay - only on active card */}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-6 text-white"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <h3 className="font-display text-2xl mb-2">{item.title}</h3>
                      {item.description && (
                        <p className="font-serif text-sm text-white/80 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Navigation */}
        <motion.button
          onClick={handlePrev}
          className="absolute left-8 z-20 p-3 bg-primary/20 hover:bg-primary/40 text-primary backdrop-blur-sm transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={28} />
        </motion.button>

        <motion.button
          onClick={handleNext}
          className="absolute right-8 z-20 p-3 bg-primary/20 hover:bg-primary/40 text-primary backdrop-blur-sm transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={28} />
        </motion.button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {items.map((_, idx) => (
          <motion.button
            key={idx}
            onClick={() => goTo(idx)}
            className={`h-2 transition-all ${
              idx === current ? 'bg-accent w-8' : 'bg-primary/30 w-2 hover:bg-primary/50'
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="text-center mt-4 font-serif text-foreground/50">
        {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
      </div>
    </div>
  );
}
