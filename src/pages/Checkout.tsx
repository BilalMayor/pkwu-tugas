import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    toast.success("Order placed successfully!", { description: "Thank you for your purchase!" });
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-20 flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <h2 className="font-display text-2xl font-bold">Cart is Empty</h2>
            <p className="text-muted-foreground">Browse the marketplace to find amazing 3D assets.</p>
            <Link to="/marketplace" className="inline-block gradient-primary text-primary-foreground font-semibold px-6 py-3 rounded-lg">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-3xl font-bold text-center mb-12"
          >
            Checkout
          </motion.h1>

          <div className="glass rounded-2xl p-6 space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.design.id} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                <img src={item.design.thumbnail} alt={item.design.title} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium">{item.design.title}</p>
                </div>
                <span className="font-bold text-primary">{item.design.price} ETH</span>
              </div>
            ))}
          </div>

          <div className="glass rounded-2xl p-6 space-y-4 mb-6">
            <h3 className="font-semibold">Payment Method</h3>
            <div className="grid grid-cols-2 gap-3">
              {["Credit Card", "E-Wallet", "Crypto", "Bank Transfer"].map((method) => (
                <button key={method} className="glass-hover text-sm py-3 rounded-lg text-center">{method}</button>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-6 space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{totalPrice.toFixed(2)} ETH</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Platform Fee</span>
              <span>0.05 ETH</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="neon-text">{(totalPrice + 0.05).toFixed(2)} ETH</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full gradient-primary text-primary-foreground font-bold py-4 rounded-lg mt-4 hover:opacity-90 transition-opacity"
            >
              Complete Purchase
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Checkout;
