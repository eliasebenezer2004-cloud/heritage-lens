import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';
import { ImageReveal } from '@/components/ImageReveal';

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  category: string;
  description: string;
}

interface PortfolioFilterProps {
  items: PortfolioItem[];
  categories: string[];
}

/**
 * PortfolioFilter - Advanced filtering system with smooth animations
 * Supports category-based filtering with staggered reveals
 */
export const PortfolioFilter: React.FC<PortfolioFilterProps> = ({
  items,
  categories,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredItems, setFilteredItems] = useState(items);

  React.useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredItems(items);
    } else {
      setFilteredItems(items.filter((item) => item.category === activeCategory));
    }
  }, [activeCategory, items]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,

      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <div>
      {/* Filter Buttons */}
      <motion.div
        className="flex flex-wrap gap-4 mb-12 justify-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {['All', ...categories].map((category) => (
          <motion.button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 font-serif transition-all duration-300 relative overflow-hidden ${
              activeCategory === category
                ? 'text-white'
                : 'text-foreground hover:text-accent'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Background animation */}
            {activeCategory === category && (
              <motion.div
                className="absolute inset-0 bg-accent -z-10"
                layoutId="activeCategory"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            {category}
          </motion.button>
        ))}
      </motion.div>

      {/* Portfolio Grid */}
      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="wait">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="group relative overflow-hidden bg-card"
            >
              {/* Image Container with Overlay */}
              <div className="relative h-80 overflow-hidden">
                <ImageReveal direction="horizontal" delay={idx * 0.1}>
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                </ImageReveal>

                {/* Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent flex flex-col justify-end p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-white font-display text-2xl mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 font-serif text-sm mb-4">
                    {item.description}
                  </p>
                  <motion.button
                    className="w-full py-2 bg-accent text-primary font-serif hover:bg-accent/90 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Details
                  </motion.button>
                </motion.div>
              </div>

              {/* Category Badge */}
              <motion.div
                className="absolute top-4 right-4 bg-accent text-primary px-3 py-1 font-serif text-sm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {item.category}
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <motion.div
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-muted-foreground font-serif text-lg">
            No items found in this category
          </p>
        </motion.div>
      )}
    </div>
  );
};
