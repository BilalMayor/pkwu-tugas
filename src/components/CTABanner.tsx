import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroCharacter from "@/assets/hero-character.png";

const CTABanner = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass neon-border"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-transparent to-neon-purple/5" />
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase leading-tight">
                Create Your Own <span className="neon-text">3D Model!</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Unleash your creativity and bring your digital art to life! With our easy-to-use platform, you can design, mint, and showcase your unique creations.
              </p>
              <Link
                to="/studio"
                className="inline-block bg-neon-green/90 text-primary-foreground font-semibold px-8 py-3 rounded-full hover:bg-neon-green transition-colors"
              >
                Get Started
              </Link>
            </div>
            <div className="flex justify-center">
              <img
                src={heroCharacter}
                alt="Create 3D"
                className="w-64 h-64 object-contain animate-float"
                loading="lazy"
                width={800}
                height={1024}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
