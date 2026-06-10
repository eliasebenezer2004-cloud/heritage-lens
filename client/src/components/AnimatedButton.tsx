import { motion } from 'framer-motion';
import React from 'react';

interface AnimatedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'magnetize';
  className?: string;
}

/**
 * AnimatedButton - High-level interactive button component
 * Inspired by Skiper UI and Aceternity patterns
 * Features: Smooth hover effects, scale animations, glassmorphism
 */
export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
}) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const variants = {
    primary: {
      base: 'bg-primary text-primary-foreground font-bold px-8 py-3 border-2 border-primary',
      hover: 'shadow-lg shadow-primary/30',
    },
    secondary: {
      base: 'bg-transparent text-primary font-bold px-8 py-3 border-2 border-primary',
      hover: 'bg-primary text-primary-foreground',
    },
    magnetize: {
      base: 'bg-primary text-primary-foreground font-bold px-8 py-3 border-2 border-accent',
      hover: 'shadow-lg shadow-accent/30',
    },
  };

  const variantStyle = variants[variant];

  return (
    <motion.button
      className={`${variantStyle.base} ${isHovered ? variantStyle.hover : ''} transition-all duration-300 ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <motion.span
        initial={{ opacity: 1 }}
        animate={{ opacity: isHovered ? 0.8 : 1 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
};

/**
 * GlassButton - Glassmorphism button with backdrop blur
 */
export const GlassButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
}> = ({ children, onClick }) => {
  return (
    <motion.button
      className="px-8 py-3 border-2 border-primary/30 bg-primary/10 backdrop-blur-md text-primary font-bold hover:bg-primary/20 transition-all duration-300"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
