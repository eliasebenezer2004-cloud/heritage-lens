import { motion } from 'framer-motion';
import React from 'react';

/**
 * LayeredHeroSection - Hero with overlapping text and decorative elements
 */
export const LayeredHeroSection: React.FC<{
  title: string;
  subtitle: string;
  backgroundImage: string;
}> = ({ title, subtitle, backgroundImage }) => {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 film-grain"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2 }}
      />

      {/* Overlay Layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />

      {/* Decorative Overlapping Shapes */}
      <motion.div
        className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content - Layered on top */}
      <div className="relative h-full flex flex-col items-center justify-center container mx-auto px-4 z-10">
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display text-7xl text-white leading-tight">
            {title}
          </h1>
          <p className="font-serif text-2xl text-white/90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-32 h-32 border-2 border-accent/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />

        <motion.div
          className="absolute bottom-1/4 right-10 w-24 h-24 border-2 border-white/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </div>
  );
};
