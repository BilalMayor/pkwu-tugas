import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, ArrowLeft, Eye, Star } from "lucide-react";
import { designs, getUser } from "@/data/seedData";
import { useCart } from "@/context/CartContext";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Box, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Suspense } from "react";

const FloatingModel = () => (
  <>
    <ambientLight intensity={0.5} />
    <directionalLight position={[5, 5, 5]} intensity={1} />
    <Sphere args={[1, 64, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial color="#00ccff" distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
    </Sphere>
    <Box args={[0.5, 0.5, 0.5]} position={[1.8, 0.5, 0]}>
      <meshStandardMaterial color="#8A2BE2" metalness={0.6} roughness={0.3} />
    </Box>
    <OrbitControls enableZoom enablePan autoRotate autoRotateSpeed={2} />
  </>
);

const DesignDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const design = designs.find((d) => d.id === id);
  const creator = design ? getUser(design.userId) : null;

  if (!design) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Design not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Marketplace
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 3D Viewer */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="aspect-square glass rounded-2xl overflow-hidden neon-border"
            >
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-muted-foreground">Loading 3D...</div>}>
                <Canvas camera={{ position: [3, 2, 3] }}>
                  <FloatingModel />
                </Canvas>
              </Suspense>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h1 className="font-display text-3xl font-bold">{design.title}</h1>

              <div className="flex items-center gap-4">
                {creator && (
                  <div className="flex items-center gap-2">
                    <img src={creator.avatar} alt={creator.name} className="w-8 h-8 rounded-full" />
                    <span className="text-sm text-muted-foreground">by <span className="text-foreground">{creator.name}</span></span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Eye className="w-4 h-4" /> {design.views}
                </div>
                <div className="flex items-center gap-1 text-sm text-neon-green">
                  <Star className="w-4 h-4 fill-current" /> {design.rating}
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{design.description}</p>

              <div className="glass rounded-xl p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Poly Count</span>
                  <span>{design.polyCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Rigged</span>
                  <span className={design.isRigged ? "text-neon-green" : "text-destructive"}>{design.isRigged ? "Yes" : "No"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Animated</span>
                  <span className={design.isAnimated ? "text-neon-green" : "text-destructive"}>{design.isAnimated ? "Yes" : "No"}</span>
                </div>
              </div>

              <div className="font-display text-4xl font-bold neon-text">{design.price} ETH</div>

              <div className="flex gap-3">
                <button
                  onClick={() => { addItem(design); toast.success("Added to cart!"); }}
                  className="flex-1 gradient-primary text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button
                  onClick={() => toast.success("Added to wishlist!")}
                  className="p-3 glass-hover rounded-lg"
                >
                  <Heart className="w-5 h-5 text-neon-pink" />
                </button>
              </div>

              <button
                onClick={() => toast("Coming Soon", { description: "Live View Sessions will be available soon!" })}
                className="w-full glass-hover text-foreground font-semibold py-3 rounded-lg hover:neon-border transition-all"
              >
                Request Live View Session
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DesignDetail;
