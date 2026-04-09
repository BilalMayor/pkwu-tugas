import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroCharacter from "@/assets/hero-character.png";

const stats = [
  { value: "42K+", label: "User Active" },
  { value: "8K+", label: "Artworks" },
  { value: "2K+", label: "Artists" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-6xl font-bold text-center leading-tight"
        >
          Discover & Collect Extraordinary{" "}
          <span className="neon-text">Rare NFTs</span>
        </motion.h1>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left - Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              Digital marketplace for crypto collectibles and non-fungible tokens (NFT). Buy, sell, and discover exclusive digital assets.
            </p>
            <Link
              to="/marketplace"
              className="inline-block gradient-primary text-primary-foreground font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Discover
            </Link>
            <div className="flex items-center gap-3 pt-4">
              <span className="text-muted-foreground text-sm">Available on the</span>
              <span className="font-semibold text-lg">App Store</span>
            </div>
          </motion.div>

          {/* Center - Hero Character */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/10 to-neon-purple/10 rounded-full blur-2xl scale-110" />
              <div className="relative w-80 h-96 rounded-[2rem] overflow-hidden border border-border/30">
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
                <img
                  src={heroCharacter}
                  alt="SketchToon Hero Character"
                  className="relative z-10 w-full h-full object-contain animate-float"
                  width={800}
                  height={1024}
                />
              </div>
            </div>
          </motion.div>

          {/* Right - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="text-center lg:text-right"
              >
                <div className="font-display text-3xl font-bold">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
