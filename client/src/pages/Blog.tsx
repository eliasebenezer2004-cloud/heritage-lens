import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, User } from "lucide-react";
import { ImageReveal } from "@/components/ImageReveal";

/**
 * Blog Page - The Heritage Lens
 * Photography insights and wedding tips
 */

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "10 Tips for Perfect Wedding Photography",
      excerpt: "Learn the essential tips to ensure your wedding photographer captures every precious moment beautifully.",
      author: "Arun Kumar",
      date: "June 8, 2026",
      category: "Photography Tips",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/hero_luxury_wedding-i87vk5ZDJN9VZXjU4yDxP7.webp",
    },
    {
      id: 2,
      title: "Understanding Tamil Wedding Traditions",
      excerpt: "A deep dive into the rich cultural traditions of Tamil weddings and how to preserve them through photography.",
      author: "Priya Sharma",
      date: "June 5, 2026",
      category: "Cultural Insights",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/blog_wedding_details-bChB7zBC7YrzqjStcWVqwj.webp",
    },
    {
      id: 3,
      title: "The Art of Candid Photography",
      excerpt: "Discover how candid moments often tell the most authentic stories of your wedding day.",
      author: "Vikram Singh",
      date: "May 30, 2026",
      category: "Photography Techniques",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_couple_portrait-RXcyXYroyhsoaSsmeJiFXy.webp",
    },
    {
      id: 4,
      title: "Pre-Wedding Shoot Ideas for Modern Couples",
      excerpt: "Creative and contemporary ideas for your pre-wedding photoshoot that reflect your unique love story.",
      author: "Arun Kumar",
      date: "May 25, 2026",
      category: "Pre-Wedding",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_ceremony_moment-DppsqfdudGMujZWLRxZyJ5.webp",
    },
    {
      id: 5,
      title: "How to Choose the Right Wedding Photographer",
      excerpt: "A comprehensive guide to selecting the perfect photographer who understands your vision and values.",
      author: "Priya Sharma",
      date: "May 20, 2026",
      category: "Guide",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_celebration-E8qYtaXu3excZLkW6DbTma.webp",
    },
    {
      id: 6,
      title: "Wedding Photography Trends 2026",
      excerpt: "Explore the latest trends in wedding photography and how they're transforming the industry.",
      author: "Vikram Singh",
      date: "May 15, 2026",
      category: "Trends",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/gallery_moment_2-k8VNaJGwXhn6SjhmF6uRDg.webp",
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
            <h1 className="text-5xl md:text-6xl font-black mb-6">Our Blog</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Photography tips, cultural insights, and wedding inspiration
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 px-4">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-2 gap-12 items-center mb-20"
          >
            <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663746376736/Ujbz7HeCdvoPYoXMRTRbQs/blog_wedding_details-bChB7zBC7YrzqjStcWVqwj.webp" alt="Featured Article" className="h-96 w-full object-cover" />
            <div>
              <span className="text-primary font-bold text-sm">{articles[0].category}</span>
              <h2 className="text-4xl font-black mb-4">{articles[0].title}</h2>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                {articles[0].excerpt}
              </p>
              <div className="flex gap-6 mb-6 text-sm text-muted-foreground">
                <div className="flex gap-2 items-center">
                  <User className="h-4 w-4" />
                  {articles[0].author}
                </div>
                <div className="flex gap-2 items-center">
                  <Calendar className="h-4 w-4" />
                  {articles[0].date}
                </div>
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Read Full Article
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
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
              className="text-4xl font-black mb-12"
            >
              Latest Articles
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {articles.slice(1).map((article) => (
                <motion.div
                  key={article.id}
                  variants={itemVariants}
                  className="group cursor-pointer"
                  whileHover={{ y: -8 }}
                >
                  <Card className="overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow border-border">
                    <div className="h-48 overflow-hidden">
                      <ImageReveal>
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                      </ImageReveal>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <span className="text-primary font-bold text-xs mb-2">
                        {article.category}
                      </span>
                      <h3 className="text-lg font-bold mb-3 flex-1">{article.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{article.excerpt}</p>
                      <div className="flex gap-4 text-xs text-muted-foreground pt-4 border-t border-border">
                        <div className="flex gap-1 items-center">
                          <User className="h-3 w-3" />
                          {article.author}
                        </div>
                        <div className="flex gap-1 items-center">
                          <Calendar className="h-3 w-3" />
                          {article.date}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-accent text-accent-foreground">
        <div className="container max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">Subscribe to Our Newsletter</h2>
            <p className="text-lg mb-8 opacity-90">
              Get photography tips, wedding inspiration, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-accent-foreground text-accent"
              />
              <Button
                className="bg-primary-foreground text-primary hover:bg-muted"
              >
                Subscribe
              </Button>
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
            <h2 className="text-4xl font-black mb-6">Ready to Book Your Session?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's capture your beautiful moments with The Heritage Lens.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get in Touch
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
