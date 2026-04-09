import { useState } from "react";
import { motion } from "framer-motion";
import { Filter, Search } from "lucide-react";
import { designs, getUser, categories } from "@/data/seedData";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Marketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const { addItem } = useCart();

  const filtered = designs.filter((d) => {
    if (selectedCategory !== "all" && d.categoryId !== selectedCategory) return false;
    if (search && !d.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl font-bold text-center mb-12"
          >
            Discover <span className="neon-text">3D Assets</span>
          </motion.h1>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
            <div className="flex items-center gap-2 glass rounded-full px-4 py-2">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search designs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent text-sm outline-none w-48 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <button
                onClick={() => setSelectedCategory("all")}
                className={`text-sm px-4 py-1.5 rounded-full transition-colors ${selectedCategory === "all" ? "gradient-primary text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-sm px-4 py-1.5 rounded-full transition-colors ${selectedCategory === cat.id ? "gradient-primary text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((design, i) => {
              const creator = getUser(design.userId);
              return (
                <motion.div
                  key={design.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-hover rounded-2xl overflow-hidden group"
                >
                  <Link to={`/design/${design.id}`}>
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={design.thumbnail}
                        alt={design.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                        width={512}
                        height={512}
                      />
                    </div>
                  </Link>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{design.title}</h3>
                      <span className="text-neon-green text-sm font-bold">{design.price} ETH</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {creator && (
                        <>
                          <img src={creator.avatar} alt={creator.name} className="w-5 h-5 rounded-full" />
                          <span className="text-muted-foreground text-xs">{creator.name}</span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{design.polyCount.toLocaleString()} polys</span>
                      {design.isRigged && <span className="text-neon-cyan">• Rigged</span>}
                      {design.isAnimated && <span className="text-neon-purple">• Animated</span>}
                    </div>
                    <button
                      onClick={() => { addItem(design); toast.success(`${design.title} added to cart`); }}
                      className="w-full gradient-primary text-primary-foreground text-sm font-semibold py-2 rounded-lg hover:opacity-90 transition-opacity"
                    >
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Marketplace;
