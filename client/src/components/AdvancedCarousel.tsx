import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState, useEffect } from 'react';

export interface CarouselItem {
  id: string;
  image: string;
  title: string;
  description?: string;
}

export type CarouselAnimation = 'deck' | 'circular' | 'flip' | 'fade-scale';

interface AdvancedCarouselProps {
  items: CarouselItem[];
  autoplay?: boolean;
  autoplayInterval?: number;
  animation?: CarouselAnimation;
}

/**
 * AdvancedCarousel - Premium carousel with multiple animation styles
 * Supports: Deck-style stacking, Circular rotation, Flip transitions, Fade-scale effects
 */
export const AdvancedCarousel: React.FC<AdvancedCarouselProps> = ({
  items,
  autoplay = true,
  autoplayInterval = 5000,
  animation = 'deck',
}) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
      setDirection(1);
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, items.length]);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % items.length);
    setDirection(1);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
    setDirection(-1);
  };

  const getAnimationVariants = () => {
    switch (animation) {
      case 'deck':
        return deckVariants;
      case 'circular':
        return circularVariants;
      case 'flip':
        return flipVariants;
      case 'fade-scale':
        return fadeScaleVariants;
      default:
        return deckVariants;
    }
  };

  const variants = getAnimationVariants();

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Carousel Container */}
      <div className="relative w-full h-full max-w-5xl mx-auto">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.5 },
              rotateY: { duration: 0.6 },
              scale: { duration: 0.5 },
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <motion.div
              className="relative w-full h-full"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={items[current].image}
                alt={items[current].title}
                className="w-full h-full object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

              {/* Content */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 p-12 text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <h2 className="text-5xl font-display mb-3">{items[current].title}</h2>
                {items[current].description && (
                  <p className="text-lg font-serif text-white/90 max-w-2xl">
                    {items[current].description}
                  </p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.button
          onClick={handlePrev}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 text-white transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={32} />
        </motion.button>

        <motion.button
          onClick={handleNext}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 text-white transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={32} />
        </motion.button>

        {/* Dot Indicators */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {items.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => {
                setCurrent(idx);
                setDirection(idx > current ? 1 : -1);
              }}
              className={`h-3 transition-all ${
                idx === current ? 'bg-accent w-8' : 'bg-white/50 w-3 hover:bg-white/70'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>

        {/* Counter */}
        <motion.div
          className="absolute top-8 right-8 z-20 text-white font-serif"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-lg">
            {String(current + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
        </motion.div>
      </div>
    </div>
  );
};

/**
 * Deck-style animation: Cards stack and slide
 */
const deckVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
  }),
};

/**
 * Circular animation: Rotates around center
 */
const circularVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    transition: {
      rotateY: { duration: 0.6 },
    },
  },
  exit: (direction: number) => ({
    rotateY: direction < 0 ? 90 : -90,
    opacity: 0,
  }),
};

/**
 * Flip animation: 3D flip effect
 */
const flipVariants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 180 : -180,
    opacity: 0,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    rotateY: direction < 0 ? 180 : -180,
    opacity: 0,
  }),
};

/**
 * Fade-scale animation: Smooth fade with scale
 */
const fadeScaleVariants = {
  enter: () => ({
    opacity: 0,
    scale: 0.8,
  }),
  center: {
    opacity: 1,
    scale: 1,
  },
  exit: () => ({
    opacity: 0,
    scale: 1.2,
  }),
};

/**
 * CompactCarousel - Smaller carousel for gallery sections
 */
export const CompactCarousel: React.FC<{
  items: CarouselItem[];
  animation?: CarouselAnimation;
}> = ({ items, animation = 'fade-scale' }) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % items.length);
    setDirection(1);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + items.length) % items.length);
    setDirection(-1);
  };

  const getAnimationVariants = () => {
    switch (animation) {
      case 'deck':
        return deckVariants;
      case 'circular':
        return circularVariants;
      case 'flip':
        return flipVariants;
      case 'fade-scale':
        return fadeScaleVariants;
      default:
        return fadeScaleVariants;
    }
  };

  const variants = getAnimationVariants();

  return (
    <div className="relative w-full h-96 overflow-hidden bg-card border border-border">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.img
          key={current}
          src={items[current].image}
          alt={items[current].title}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
            rotateY: { duration: 0.6 },
            scale: { duration: 0.5 },
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Navigation */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 hover:bg-black/50 text-white transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 hover:bg-black/50 text-white transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {items.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrent(idx);
              setDirection(idx > current ? 1 : -1);
            }}
            className={`h-2 transition-all ${
              idx === current ? 'bg-accent w-6' : 'bg-white/50 w-2 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
