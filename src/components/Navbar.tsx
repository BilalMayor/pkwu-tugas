import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";

const Navbar = () => {
  const { totalItems, setIsOpen } = useCart();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl font-bold neon-text">SK</span>
          <span className="text-muted-foreground text-sm hidden sm:inline">marketplace</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="text-primary font-medium">Home</Link>
          <Link to="/marketplace" className="text-muted-foreground hover:text-foreground transition-colors">Discover</Link>
          <Link to="/studio" className="text-muted-foreground hover:text-foreground transition-colors">Studio</Link>
          <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center glass rounded-full px-4 py-2 gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Browse shop"
              className="bg-transparent text-sm outline-none w-32 text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="relative p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <ShoppingCart className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 gradient-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </button>

          <Link to="/login" className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <User className="w-5 h-5 text-foreground" />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
