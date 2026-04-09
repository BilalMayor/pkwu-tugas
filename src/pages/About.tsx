import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            <div className="text-center space-y-4">
              <h1 className="font-display text-4xl font-bold">
                About <span className="neon-text">SketchToon</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                The largest 3D Marketplace. Unique and authentic digital creations made possible by blockchain technology.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Create", desc: "Design stunning 3D models with our in-browser studio." },
                { title: "Trade", desc: "Buy and sell unique digital assets on our marketplace." },
                { title: "Collaborate", desc: "Connect with designers for custom freelance projects." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="glass-hover rounded-2xl p-6 text-center space-y-3"
                >
                  <h3 className="font-display text-xl font-bold neon-text">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
