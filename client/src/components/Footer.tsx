import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

/**
 * Footer Component
 * Premium footer with decorative elements and animated social links
 */

export default function Footer() {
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
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Decorative corner element */}
      <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-accent/30 -translate-y-4 translate-x-4" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-2 border-l-2 border-accent/30 translate-y-4 -translate-x-4" />

      <div className="container py-20 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-black mb-4">The Heritage Lens</h3>
            <p className="opacity-75 text-sm leading-relaxed">
              Capturing Tamil Nadu's most precious moments with artistry, authenticity, and excellence.
            </p>
            {/* Decorative line */}
            <motion.div
              className="h-0.5 bg-accent mt-4 w-12"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{ originX: 0 }}
            />
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/gallery", label: "Gallery" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="opacity-75 hover:opacity-100 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-lg">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/services", label: "Wedding Photography" },
                { href: "/services", label: "Pre-Wedding Shoots" },
                { href: "/services", label: "Family Portraits" },
                { href: "/services", label: "Event Photography" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="opacity-75 hover:opacity-100 hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-lg">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2 items-start opacity-75">
                <Phone className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-2 items-start opacity-75">
                <Mail className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>hello@theheritagelens.com</span>
              </li>
              <li className="flex gap-2 items-start opacity-75">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Trichy, Tamil Nadu</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8 mb-8" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center text-sm opacity-75"
        >
          <p>&copy; 2026 The Heritage Lens. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {["Instagram", "Facebook", "Pinterest"].map((social) => (
              <motion.a
                key={social}
                href="#"
                className="hover:opacity-100 transition-opacity"
                whileHover={{ y: -2 }}
              >
                {social}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
