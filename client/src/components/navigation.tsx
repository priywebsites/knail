import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      className={`fixed top-0 w-full z-50 backdrop-blur-md border-b border-steel-gray/30 transition-all duration-300 ${
        scrolled ? 'bg-premium-black/95' : 'bg-premium-black/70'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <h1 className="text-2xl font-bold accent-shine cursor-pointer" onClick={() => scrollToSection('hero')}>
              KING BARBER
            </h1>
          </motion.div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'Services', id: 'services' },
                { name: 'Our Work', id: 'work' },
                { name: 'About', id: 'about' },
                { name: 'Reviews', id: 'reviews' },
                { name: 'Find Us', id: 'contact' }
              ].map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-accent-red transition-colors duration-300 font-medium relative group"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {item.name}
                  <motion.div 
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-red group-hover:w-full transition-all duration-300"
                    whileHover={{ width: "100%" }}
                  />
                </motion.button>
              ))}
            </div>
          </div>
          
          <motion.a 
            href="tel:+14025021337" 
            className="premium-gradient text-premium-black px-6 py-2 rounded-full font-semibold text-sm hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Now
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}
