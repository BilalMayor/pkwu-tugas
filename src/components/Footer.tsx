import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-xl font-bold neon-text">SK</span>
            <span className="text-muted-foreground text-sm ml-1">marketplace</span>
          </div>

          <div>
            <h4 className="font-semibold mb-4">My Account</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/profile" className="hover:text-foreground transition-colors">Profile</Link></li>
              <li><Link to="/marketplace" className="hover:text-foreground transition-colors">Collections</Link></li>
              <li><Link to="/wishlist" className="hover:text-foreground transition-colors">Favourites</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition-colors">Articles</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">Newsletter</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">F.A.Q</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Search</h4>
            <div className="flex">
              <input
                type="text"
                placeholder="Search..."
                className="bg-secondary rounded-l-lg px-3 py-2 text-sm outline-none flex-1 text-foreground placeholder:text-muted-foreground"
              />
              <button className="gradient-primary text-primary-foreground px-4 py-2 rounded-r-lg text-sm font-medium">
                Search
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            The largest 3D Marketplace. Unique and authentic digital creations. Made possible by blockchain technology.
          </p>
          <p className="text-sm text-muted-foreground">© 2024 SketchToon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
