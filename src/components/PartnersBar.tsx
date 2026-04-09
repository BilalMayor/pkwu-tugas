import { motion } from "framer-motion";

const partners = ["Binance", "MetaMask", "Bitget Wallet", "Tonkeeper", "Uniswap", "Exodus"];

const PartnersBar = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-8 border-t border-b border-border"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-8 md:gap-16 flex-wrap">
          {partners.map((name) => (
            <span key={name} className="text-muted-foreground text-sm font-medium hover:text-foreground transition-colors cursor-pointer">
              {name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PartnersBar;
