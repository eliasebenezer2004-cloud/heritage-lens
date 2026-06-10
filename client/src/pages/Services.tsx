import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { ImageReveal } from "@/components/ImageReveal";

/**
 * Services Page - The Heritage Lens
 * Detailed service offerings with modern Indian design
 */

export default function Services() {
  const servicePackages = [
    {
      name: "Essential",
      price: "₹35,000",
      duration: "6 hours",
      color: "bg-muted",
      features: [
        "Professional photography coverage",
        "Candid and posed shots",
        "Same-day editing",
        "500+ edited photos",
        "Digital delivery",
        "1 photographer",
      ],
      popular: false,
    },
    {
      name: "Premium",
      price: "₹65,000",
      duration: "10 hours",
      color: "bg-primary",
      textColor: "text-primary-foreground",
      features: [
        "Full day coverage",
        "Pre-wedding shoot",
        "Candid & traditional shots",
        "1000+ edited photos",
        "Digital + USB delivery",
        "2 photographers",
        "Drone photography",
        "Same-day highlight video",
      ],
      popular: true,
    },
    {
      name: "Luxury",
      price: "₹1,25,000",
      duration: "2 days",
      color: "bg-accent",
      textColor: "text-accent-foreground",
      features: [
        "Multi-day coverage",
        "Pre-wedding & engagement shoot",
        "2000+ edited photos",
        "Professional album",
        "Drone & cinematic video",
        "3 photographers",
        "Premium editing",
        "Custom coffee table book",
        "Lifetime digital backup",
      ],
      popular: false,
    },
  ];

  const eventTypes = [
    {
      title: "Weddings",
      description: "Complete wedding coverage from ceremonies to reception, capturing every cultural moment with artistic excellence.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp",
    },
    {
      title: "Engagements",
      description: "Pre-wedding and engagement shoots that celebrate your love story with contemporary and traditional aesthetics.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_couple_portrait-RXcyXYroyhsoaSsmeJiFXy.webp",
    },
    {
      title: "Baby Showers",
      description: "Joyful moments of family celebrations, capturing the excitement and love surrounding new beginnings.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_3-jeJQgccSVfuKcCo2ckUPh5.webp",
    },
    {
      title: "First Birthdays",
      description: "Milestone moments that mark the beginning of a child's journey, preserved with warmth and creativity.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_celebration-E8qYtaXu3excZLkW6DbTma.webp",
    },
    {
      title: "Family Portraits",
      description: "Timeless family portraits that celebrate bonds and create heirlooms for generations to come.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_1-88BtXXkL7xJmtYmncX4ntv.webp",
    },
    {
      title: "Corporate Events",
      description: "Professional event photography for conferences, product launches, and corporate celebrations.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/blog_wedding_details-bChB7zBC7YrzqjStcWVqwj.webp",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive photography solutions tailored to your event and vision
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 px-4">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black text-center mb-12"
            >
              Wedding Photography Packages
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {servicePackages.map((pkg, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`${pkg.color} ${pkg.textColor || 'text-foreground'} p-8 relative`}
                  whileHover={{ y: -8 }}
                >
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 text-sm font-bold">
                      MOST POPULAR
                    </div>
                  )}
                  <h3 className="text-2xl font-black mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-black mb-2">{pkg.price}</div>
                  <p className="opacity-75 mb-6">{pkg.duration} coverage</p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex gap-3">
                        <Check className="h-5 w-5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                    <Button
                      className={
                        pkg.popular
                          ? "w-full bg-primary-foreground text-primary hover:bg-muted"
                          : "w-full"
                      }
                      variant={pkg.popular ? "default" : "outline"}
                    >
                    Book Now
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black text-center mb-12"
            >
              Event Photography Services
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {eventTypes.map((event, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group cursor-pointer"
                  whileHover={{ y: -8 }}
                >
                  <div className="h-48 mb-4 relative overflow-hidden">
                    <ImageReveal>
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    </ImageReveal>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground text-sm">{event.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-20 px-4">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black text-center mb-12"
            >
              Premium Add-ons
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: "Drone Photography", price: "₹15,000" },
                { name: "Cinematic Video (4K)", price: "₹25,000" },
                { name: "Professional Album", price: "₹8,000" },
                { name: "Coffee Table Book", price: "₹12,000" },
                { name: "Pre-Wedding Shoot", price: "₹10,000" },
                { name: "Engagement Session", price: "₹8,000" },
                { name: "Same-Day Highlights Video", price: "₹5,000" },
                { name: "Extended Coverage (2 hrs)", price: "₹5,000" },
              ].map((addon, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-card p-6 flex justify-between items-center hover:shadow-lg transition-shadow border border-border"
                >
                  <span className="font-semibold">{addon.name}</span>
                  <span className="text-primary font-bold">{addon.price}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-accent text-accent-foreground">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl font-black text-center mb-12"
            >
              Why Choose The Heritage Lens?
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                "15+ years of wedding photography experience",
                "Award-winning creative team",
                "State-of-the-art equipment and technology",
                "100% satisfaction guarantee",
                "Lifetime digital backup of all photos",
                "Professional post-production and editing",
                "Flexible packages for every budget",
                "Same-day editing and highlights delivery",
              ].map((reason, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-accent-foreground flex-shrink-0 flex items-center justify-center">
                    <Check className="h-4 w-4 text-accent" />
                  </div>
                  <span className="text-lg">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">Let's Discuss Your Event</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every event is unique. Contact us for a personalized quote and consultation.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get a Quote
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
