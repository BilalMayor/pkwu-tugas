import { motion } from "framer-motion";
import { designs, getUser } from "@/data/seedData";
import { Link } from "react-router-dom";

const TrendingAuctions = () => {
  const auctionItems = designs.slice(1, 4);
  const countdowns = ["10 : 03 : 12", "11 : 20 : 08", "05 : 14 : 03"];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-bold text-center mb-12"
        >
          Trending <span className="neon-text">Auctions</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {auctionItems.map((design, i) => {
            const creator = getUser(design.userId);
            return (
              <motion.div
                key={design.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Link to={`/design/${design.id}`} className="block glass-hover rounded-2xl overflow-hidden">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={design.thumbnail}
                      alt={design.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      width={512}
                      height={512}
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <h3 className="font-semibold text-lg">{design.title}</h3>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        created by <span className="text-neon-green">{creator?.name}</span>
                      </span>
                      <div className="text-right">
                        <span className="text-neon-green font-bold">{design.price.toFixed(2)}</span>
                        <div className="text-muted-foreground text-xs">Highest Bid</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <button className="gradient-primary text-primary-foreground text-sm font-semibold px-6 py-2 rounded-full hover:opacity-90 transition-opacity">
                        Place a bid
                      </button>
                      <span className="text-sm font-mono text-muted-foreground">{countdowns[i]}</span>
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

export default TrendingAuctions;
