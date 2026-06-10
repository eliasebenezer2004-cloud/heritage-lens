import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Award, Eye, Heart, Users } from "lucide-react";

/**
 * About Page - The Heritage Lens
 * Modern Indian design with sharp boxy elements
 * Comprehensive company story and values
 */

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion for Moments",
      description: "We believe every moment deserves to be captured with genuine emotion and artistic excellence. Your story matters to us.",
    },
    {
      icon: Eye,
      title: "Artistic Vision",
      description: "Contemporary photography meets cultural authenticity. We blend modern aesthetics with traditional Indian values.",
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Your vision drives our work. We collaborate closely to ensure your expectations are not just met, but exceeded.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Award-winning photography with meticulous attention to detail, lighting, and composition in every frame.",
    },
  ];

  const team = [
    {
      name: "Arun Kumar",
      initials: "AK",
      role: "Founder & Lead Photographer",
      bio: "15+ years capturing Tamil Nadu's most cherished moments. Specializes in wedding ceremonies and cultural events.",
    },
    {
      name: "Priya Sharma",
      initials: "PS",
      role: "Creative Director",
      bio: "Expert in visual storytelling and artistic direction. Brings contemporary aesthetics to traditional celebrations.",
    },
    {
      name: "Vikram Singh",
      initials: "VS",
      role: "Senior Photographer",
      bio: "Specializes in candid moments and detail shots. Known for capturing raw emotions and authentic interactions.",
    },
    {
      name: "Neha Patel",
      initials: "NP",
      role: "Post-Production Lead",
      bio: "Master of color grading and retouching. Ensures every image reflects the beauty and emotion of the moment.",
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
            <h1 className="text-5xl md:text-6xl font-black mb-6">
              The Heritage Lens Story
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Founded in 2015, The Heritage Lens emerged from a simple belief: every wedding tells a unique story worth preserving. 
              We've since become Tamil Nadu's trusted name in contemporary wedding photography, blending modern aesthetics with 
              deep cultural understanding.
            </p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Our Portfolio
              </Button>
              <Button variant="outline" className="border-primary text-primary">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-card p-8 border border-border"
            >
              <h2 className="text-3xl font-black mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To capture and preserve the authentic emotions, cultural richness, and intimate moments of Tamil Nadu's most 
                important celebrations. We transform fleeting seconds into timeless visual narratives that families treasure for generations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every photograph is a commitment to excellence, cultural respect, and artistic integrity.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-accent text-accent-foreground p-8 border border-accent"
            >
              <h2 className="text-3xl font-black mb-4">Our Vision</h2>
              <p className="leading-relaxed mb-4">
                To be the most celebrated wedding photography studio in South India, recognized for innovative visual storytelling 
                that honors tradition while embracing contemporary creativity.
              </p>
              <p className="leading-relaxed">
                We envision a future where every family has access to world-class photography that captures their unique cultural 
                narrative with artistic excellence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
              className="text-4xl font-black text-center mb-4"
            >
              Our Core Values
            </motion.h2>
            <motion.div
              variants={itemVariants}
              className="w-16 h-1 bg-primary mx-auto mb-12"
            />

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <motion.div key={idx} variants={itemVariants}>
                    <Card className="p-8 hover:shadow-lg transition-shadow">
                      <Icon className="h-12 w-12 text-primary mb-4" />
                      <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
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
              className="text-4xl font-black text-center mb-4"
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
            >
              Talented photographers, creative directors, and post-production experts dedicated to bringing your vision to life.
            </motion.p>

            <div className="grid md:grid-cols-2 gap-8">
              {team.map((member, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="bg-card p-8 hover:shadow-lg transition-shadow border border-border"
                >
                  <div className="w-20 h-20 bg-primary text-primary-foreground flex items-center justify-center mb-4 font-display text-2xl">
                    {member.initials}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-accent text-accent-foreground">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Weddings Captured" },
              { number: "2000+", label: "Happy Families" },
              { number: "15+", label: "Years Experience" },
              { number: "50K+", label: "Photos Delivered" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-black mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-black mb-6">Ready to Work Together?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's create something extraordinary. Contact us to discuss your wedding photography needs.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Schedule a Consultation
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
