import { motion } from 'framer-motion';
import { useState } from 'react';
import { AdvancedCarousel, CompactCarousel, CarouselItem } from '@/components/AdvancedCarousel';
import { StaggerContainer, staggerItemVariants } from '@/components/AnimationEffects';
import { BackgroundTexture } from '@/components/BackgroundTexture';
import { ImageReveal } from '@/components/ImageReveal';

/**
 * Gallery Page - Premium wedding photography portfolio
 * Features: Full-screen carousel, category filtering, compact gallery carousels
 */

interface GalleryItem extends CarouselItem {
  category: string;
}

const galleryCategories = [
  { id: 'all', label: 'All Collections' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'ceremonies', label: 'Ceremonies' },
  { id: 'receptions', label: 'Receptions' },
  { id: 'family', label: 'Family' },
];

const allGalleryItems: GalleryItem[] = [
  {
    id: '1',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp',
    title: 'Eternal Bonds',
    description: 'A timeless moment of two souls becoming one, captured in the golden hour light',
    category: 'weddings',
  },
  {
    id: '2',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/blog_wedding_details-bChB7zBC7YrzqjStcWVqwj.webp',
    title: 'Sacred Details',
    description: 'The intricate beauty of traditional Tamil wedding jewelry and adornments',
    category: 'ceremonies',
  },
  {
    id: '3',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_couple_portrait-RXcyXYroyhsoaSsmeJiFXy.webp',
    title: 'Intimate Moments',
    description: 'Tender exchanges between bride and groom in their finest traditional attire',
    category: 'weddings',
  },
  {
    id: '4',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_ceremony_moment-DppsqfdudGMujZWLRxZyJ5.webp',
    title: 'Sacred Rituals',
    description: 'The ceremonial exchange of garlands - a moment of profound significance',
    category: 'ceremonies',
  },
  {
    id: '5',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_celebration-E8qYtaXu3excZLkW6DbTma.webp',
    title: 'Joyous Celebration',
    description: 'Unfiltered happiness as the couple celebrates with loved ones',
    category: 'receptions',
  },
  {
    id: '6',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp',
    title: 'Togetherness',
    description: 'A beautiful portrait of the couple in traditional finery',
    category: 'weddings',
  },
  {
    id: '7',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_1-88BtXXkL7xJmtYmncX4ntv.webp',
    title: 'First Dance',
    description: 'The magical first dance as newlyweds surrounded by loved ones',
    category: 'receptions',
  },
  {
    id: '8',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_2-k8VNaJGwXhn6SjhmF6uRDg.webp',
    title: 'Blessings',
    description: 'Elders bestowing blessings upon the couple in a deeply moving ceremony',
    category: 'ceremonies',
  },
  {
    id: '9',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_3-jeJQgccSVfuKcCo2ckUPh5.webp',
    title: 'Family Heritage',
    description: 'Multi-generational family portraits celebrating shared heritage',
    category: 'family',
  },
  {
    id: '10',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp',
    title: 'Grand Entrance',
    description: 'The couple\'s grand entrance amidst flower petals and warm applause',
    category: 'weddings',
  },
  {
    id: '11',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_couple_portrait-RXcyXYroyhsoaSsmeJiFXy.webp',
    title: 'Eternal Vows',
    description: 'The moment of exchanging vows, sealed with love and devotion',
    category: 'ceremonies',
  },
  {
    id: '12',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_celebration-E8qYtaXu3excZLkW6DbTma.webp',
    title: 'Dance of Joy',
    description: 'The reception dance floor alive with energy and celebration',
    category: 'receptions',
  },
  {
    id: '13',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/blog_wedding_details-bChB7zBC7YrzqjStcWVqwj.webp',
    title: 'Intricate Mehendi',
    description: 'The delicate artistry of bridal mehendi telling stories of love',
    category: 'ceremonies',
  },
  {
    id: '14',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_ceremony_moment-DppsqfdudGMujZWLRxZyJ5.webp',
    title: 'Sacred Fire',
    description: 'The holy fire witnessing the union of two families',
    category: 'ceremonies',
  },
  {
    id: '15',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_1-88BtXXkL7xJmtYmncX4ntv.webp',
    title: 'Together Forever',
    description: 'A family portrait capturing three generations of love and togetherness',
    category: 'family',
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredItems =
    activeCategory === 'all'
      ? allGalleryItems
      : allGalleryItems.filter((item) => item.category === activeCategory);

  const carouselItems = filteredItems.slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 border-b border-border">
        <BackgroundTexture variant="noise" opacity={0.02} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-6xl md:text-7xl text-primary">
              Our Portfolio
            </h1>
            <p className="font-serif text-xl text-foreground/70 max-w-2xl mx-auto">
              A curated collection of moments that define love, tradition, and joy
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-0 z-40 bg-card border-b border-border py-6">
        <div className="container mx-auto px-4">
          <motion.div
            className="flex gap-4 overflow-x-auto pb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {galleryCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 font-serif whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-primary text-primary-foreground border-b-2 border-accent'
                    : 'text-foreground/70 hover:text-foreground border-b-2 border-transparent'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Carousel */}
      {carouselItems.length > 0 && (
        <section className="relative">
          <AdvancedCarousel
            items={carouselItems}
            autoplay={true}
            autoplayInterval={6000}
            animation="deck"
          />
        </section>
      )}

      {/* Gallery Grid */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-primary mb-4">Featured Collections</h2>
            <p className="font-serif text-lg text-foreground/70">
              Explore our most celebrated moments
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {galleryCategories.filter(c => c.id !== 'all').map((cat) => {
              const catItems = filteredItems.filter(item => item.category === cat.id);
              return (
                <motion.div
                  key={cat.id}
                  className="mb-12"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-display text-2xl text-primary mb-6">{cat.label}</h3>
                  {catItems.length > 1 ? (
                    <CompactCarousel
                      items={catItems}
                      animation="fade-scale"
                    />
                  ) : catItems.length === 1 ? (
                    <div className="relative h-96 overflow-hidden bg-card border border-border">
                      <img
                        src={catItems[0].image}
                        alt={catItems[0].title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                        <h4 className="text-white font-display text-xl">{catItems[0].title}</h4>
                        <p className="text-white/80 font-serif text-sm">{catItems[0].description}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-card p-12 text-center text-foreground/50 font-serif border border-border">
                      Coming soon...
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Gallery Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-primary mb-4">All Photographs</h2>
            <p className="font-serif text-lg text-foreground/70">
              Every moment, beautifully preserved
            </p>
          </motion.div>

          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                className={`group relative overflow-hidden cursor-pointer ${
                  idx % 5 === 0 ? 'row-span-2 h-96' : 'h-64'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <ImageReveal direction={idx % 2 === 0 ? 'horizontal' : 'vertical'}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </ImageReveal>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-white font-display text-lg">{item.title}</h4>
                  <p className="text-white/70 font-serif text-xs">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: 500, label: 'Weddings Captured' },
              { number: 50000, label: 'Photographs Delivered' },
              { number: 98, label: 'Client Satisfaction %' },
              { number: 15, label: 'Years of Excellence' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="font-display text-5xl mb-2">{stat.number}+</h3>
                <p className="font-serif text-white/80">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-primary mb-6">Ready to Capture Your Story?</h2>
            <p className="font-serif text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
              Let's create timeless memories of your most precious moments
            </p>
            <motion.button
              className="px-12 py-4 bg-primary text-primary-foreground font-serif transition-all hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book a Consultation
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
