import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AnimatedButton, GlassButton } from '@/components/AnimatedButton';
import { TextReveal, ScrollReveal, StaggerContainer, HoverLift, CounterAnimation } from '@/components/AnimationEffects';
import { BackgroundTexture, GradientOverlay } from '@/components/BackgroundTexture';
import { BookingCalendar } from '@/components/BookingCalendar';
import { CameraIcon, HeartIcon, FlowerIcon } from '@/components/CustomIcons';
import { LayeredHeroSection } from '@/components/OverlappingElements';
import { PortfolioItem } from '@/components/PortfolioFilter';
import { TiltCard } from '@/components/TiltCard';
import { MagneticElement } from '@/components/MagneticElement';
import { CircularCarousel3D } from '@/components/CircularCarousel3D';

/**
 * The Heritage Lens - Home Page
 * Modern elegant wedding photography portfolio
 * Authentic storytelling with sophisticated animations
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const portfolioItems: PortfolioItem[] = [
    {
      id: '1',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp',
      title: 'Eternal Bonds',
      category: 'Weddings',
      description: 'Capturing the essence of two souls becoming one',
    },
    {
      id: '2',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_1-88BtXXkL7xJmtYmncX4ntv.webp',
      title: 'Sacred Moments',
      category: 'Ceremonies',
      description: 'The rituals that bind families and traditions',
    },
    {
      id: '3',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_2-k8VNaJGwXhn6SjhmF6uRDg.webp',
      title: 'Joyous Celebrations',
      category: 'Receptions',
      description: 'Unfiltered happiness and authentic connections',
    },
    {
      id: '4',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_3-jeJQgccSVfuKcCo2ckUPh5.webp',
      title: 'First Beginnings',
      category: 'Family',
      description: 'Celebrating new chapters and precious milestones',
    },
  ];

  const testimonials = [
    {
      name: 'Priya & Arjun',
      initials: 'PA',
      text: 'Every photograph is a poem. The Heritage Lens didn\'t just capture our wedding—they preserved the poetry of our love story. Their eye for detail and understanding of our cultural nuances was extraordinary.',
      rating: 5,
      event: 'Wedding',
    },
    {
      name: 'Divya & Rohan',
      initials: 'DR',
      text: 'We wanted someone who understood not just photography, but the soul of a Tamil wedding. They delivered beyond expectations. The images are timeless, the service impeccable.',
      rating: 5,
      event: 'Wedding',
    },
    {
      name: 'Anjali & Vikram',
      initials: 'AV',
      text: 'From the first consultation to the final album, professionalism meets artistry. These are photographs we\'ll treasure for generations. Truly exceptional work.',
      rating: 5,
      event: 'Wedding',
    },
  ];

  const services = [
    {
      icon: CameraIcon,
      title: 'Wedding Photography',
      description: 'Full-day coverage capturing every meaningful moment, from intimate preparations to celebratory receptions. We blend traditional Tamil aesthetics with contemporary artistry.',
      price: '₹50,000+',
    },
    {
      icon: FlowerIcon,
      title: 'Pre-Wedding Shoots',
      description: 'Romantic narratives set against Trichy\'s most beautiful locations. We create timeless imagery that tells your unique love story before the big day.',
      price: '₹15,000+',
    },
    {
      icon: HeartIcon,
      title: 'Family Portraits',
      description: 'Celebrate bonds that matter most. Intimate family sessions that capture genuine connections and create heirlooms for generations to come.',
      price: '₹8,000+',
    },
  ];

  const stats = [
    { number: 500, label: 'Weddings Celebrated', suffix: '+' },
    { number: 15, label: 'Years of Excellence', suffix: '+' },
    { number: 98, label: 'Client Satisfaction', suffix: '%' },
    { number: 50, label: 'Awards & Recognition', suffix: '+' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Layered Design */}
      <LayeredHeroSection
        title="Preserving Precious Moments"
        subtitle="Where Tamil traditions meet contemporary artistry"
        backgroundImage="https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp"
      />

      {/* About Section */}
      <section className="py-20 relative overflow-hidden">
        <BackgroundTexture variant="noise" opacity={0.02} />
        <GradientOverlay colors={['#c9a961', '#6b1f3a']} opacity={0.03} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="grid md:grid-cols-2 gap-16 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <ScrollReveal direction="left">
              <div className="space-y-6">
                <h2 className="font-display text-5xl text-primary">
                  <TextReveal>The Heritage Lens Story</TextReveal>
                </h2>
                <p className="font-serif text-lg text-foreground/80 leading-relaxed">
                  We are storytellers who believe every wedding is a masterpiece waiting to be captured. For over a decade, we've been privileged to document the most important moments in Tamil Nadu's most celebrated unions.
                </p>
                <p className="font-serif text-lg text-foreground/80 leading-relaxed">
                  Our philosophy is simple: blend the timeless elegance of Tamil traditions with the sophistication of contemporary photography. We don't just take pictures—we create heirlooms.
                </p>
                <div className="flex gap-4 pt-4">
                  <AnimatedButton variant="primary">Our Journey</AnimatedButton>
                  <AnimatedButton variant="secondary">Meet the Team</AnimatedButton>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, idx) => (
                  <TiltCard key={idx}>
                    <HoverLift>
                      <motion.div
                        className="bg-gradient-to-br from-accent to-accent/80 p-8 text-white"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className="font-display text-4xl mb-2">
                          <CounterAnimation end={stat.number} suffix={stat.suffix} />
                        </h3>
                        <p className="font-serif text-sm text-white/90">{stat.label}</p>
                      </motion.div>
                    </HoverLift>
                  </TiltCard>
                ))}
              </div>
            </ScrollReveal>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-primary mb-4">
              Our Services
            </h2>
            <p className="font-serif text-xl text-foreground/70 max-w-2xl mx-auto">
              Tailored photography packages designed for your vision and celebration
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {services.map((service, idx) => {
              const Icon = service.icon;
              const offsets = [
                'md:mt-0',
                'md:mt-12',
                'md:mt-6',
              ];
              return (
                <TiltCard key={idx} className={`h-full ${offsets[idx] || ''}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.6 }}
                    className="bg-card p-8 border border-border hover:border-accent transition-colors h-full"
                    whileHover={{ y: -8 }}
                  >
                    <MagneticElement strength={0.2} proximity={60}>
                      <Icon size={40} className="text-accent mb-4" />
                    </MagneticElement>
                    <h3 className="font-display text-2xl text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="font-serif text-foreground/70 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <p className="font-display text-xl text-accent">{service.price}</p>
                  </motion.div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section - 3D Carousel */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <CircularCarousel3D
            items={portfolioItems.map(item => ({
              id: item.id,
              image: item.image,
              title: item.title,
              description: item.description,
            }))}
            autoplay={true}
            autoplayInterval={6000}
          />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl mb-4">Voices of Joy</h2>
            <p className="font-serif text-xl text-white/80 max-w-2xl mx-auto">
              What our clients say about their experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-0 -mx-4">
            {testimonials.map((testimonial, idx) => {
              const offsets = [
                'md:translate-y-0 md:z-30',
                'md:-translate-y-4 md:z-20',
                'md:-translate-y-8 md:z-10',
              ];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className={`bg-white/10 backdrop-blur-sm p-8 border border-white/20 ${offsets[idx] || ''} relative`}
                  whileHover={{ scale: 1.03, zIndex: 40 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-accent text-primary flex items-center justify-center font-display text-sm flex-shrink-0">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-display text-white">{testimonial.name}</p>
                      <p className="font-serif text-white/70 text-sm">
                        {testimonial.event} Photography
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {Array(testimonial.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span key={i} className="text-accent text-lg">
                          ★
                        </span>
                      ))}
                  </div>
                  <p className="font-serif text-lg text-white/90 italic">
                    "{testimonial.text}"
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-primary mb-4">
              Reserve Your Date
            </h2>
            <p className="font-serif text-xl text-foreground/70">
              Check availability and book your consultation
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            <BookingCalendar
              unavailableDates={[
                new Date(2026, 5, 15),
                new Date(2026, 5, 20),
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80 relative overflow-hidden">
        <BackgroundTexture variant="grain" opacity={0.02} />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-5xl text-white mb-6">
              Let's Create Magic Together
            </h2>
            <p className="font-serif text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Your story deserves to be told beautifully. Let's capture the moments that matter most.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <AnimatedButton variant="secondary" className="bg-primary-foreground text-primary border-primary-foreground">
                Start Your Journey
              </AnimatedButton>
              <GlassButton onClick={() => window.location.href = '/contact'}>
                Get in Touch
              </GlassButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Footer */}
      <section className="py-12 bg-primary text-white border-t border-white/10">
        <div className="container mx-auto px-4">
          <StaggerContainer staggerDelay={0.1}>
            <motion.div className="flex flex-col md:flex-row gap-8 justify-center text-center">
              <div className="flex items-center justify-center gap-3">
                <Phone size={20} className="text-accent" />
                <div className="font-serif">
                  <p className="text-sm text-white/70">Call Us</p>
                  <p className="font-display">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPin size={20} className="text-accent" />
                <div className="font-serif">
                  <p className="text-sm text-white/70">Located In</p>
                  <p className="font-display">Trichy, Tamil Nadu</p>
                </div>
              </div>
            </motion.div>
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
