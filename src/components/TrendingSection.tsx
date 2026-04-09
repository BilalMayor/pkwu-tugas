import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { designs, getUser } from "@/data/seedData";
import { Link } from "react-router-dom";

const TrendingSection = () => {
  const trending = designs.slice(0, 4);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-center mb-4"
        >
          TOP <span className="neon-text">SketchToon</span> Collection
        </motion.h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((design, i) => {
            const creator = getUser(design.userId);
            return (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Link to={`/design/${design.id}`} className="block glass-hover rounded-2xl overflow-hidden group">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={design.thumbnail}
                      alt={design.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                      width={512}
                      height={512}
                    />
                    <button className="absolute top-3 right-3 p-2 glass rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-4 h-4 text-neon-pink" />
                    </button>
                  </div>
                  <div className="p-4 space-y-3">
                    <h3 className="font-semibold">{design.title}</h3>
                    <div className="flex items-center gap-2">
                      {creator && (
                        <>
                          <img src={creator.avatar} alt={creator.name} className="w-6 h-6 rounded-full" />
                          <span className="text-muted-foreground text-xs">by {creator.name}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="gradient-primary text-primary-foreground text-sm font-bold px-4 py-1.5 rounded-full">
                        {design.price} ETH
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;
